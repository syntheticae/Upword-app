import { createClient, type User } from "npm:@supabase/supabase-js@2.119.2";
import { createRemoteJWKSet, importPKCS8, jwtVerify, SignJWT } from "npm:jose@6.2.3";

const appleIssuer = "https://appleid.apple.com";
const appleKeys = createRemoteJWKSet(new URL(`${appleIssuer}/auth/keys`));
const auth = { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false };
const url = Deno.env.get("SUPABASE_URL")!;
const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
const serviceRole = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const nativeAppleClientId = "com.syntheticae.upword";
const appleWebClientId = Deno.env.get("APPLE_SIGN_IN_WEB_CLIENT_ID");

async function appleRequest(path: "token" | "revoke", clientId: string, fields: Record<string, string>) {
  const pem = Deno.env.get("APPLE_SIGN_IN_PRIVATE_KEY");
  const keyId = Deno.env.get("APPLE_SIGN_IN_KEY_ID");
  const teamId = Deno.env.get("APPLE_SIGN_IN_TEAM_ID");
  if (!pem || !keyId || !teamId) throw new Error("apple_configuration_missing");
  const clientSecret = await new SignJWT({})
    .setProtectedHeader({ alg: "ES256", kid: keyId })
    .setIssuer(teamId).setSubject(clientId).setAudience(appleIssuer)
    .setIssuedAt().setExpirationTime("5m")
    .sign(await importPKCS8(pem.replace(/\\n/g, "\n"), "ES256"));
  return fetch(`${appleIssuer}/auth/${path}`, {
    method: "POST",
    body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, ...fields }),
    signal: AbortSignal.timeout(8000),
  });
}

async function verifyAppleGrant(user: User, body: Record<string, unknown>) {
  const code = typeof body.authorizationCode === "string" && body.authorizationCode;
  const refresh = typeof body.refreshToken === "string" && body.refreshToken;
  if (Boolean(code) === Boolean(refresh)) return null;
  const clientId = code ? nativeAppleClientId : appleWebClientId;
  if (!clientId) throw new Error("apple_configuration_missing");
  const response = await appleRequest("token", clientId, code
    ? { grant_type: "authorization_code", code }
    : { grant_type: "refresh_token", refresh_token: refresh || "" });
  if (!response.ok) return null;
  const grant = await response.json();
  const token = grant.refresh_token || refresh;
  if (typeof token !== "string" || !token || typeof grant.id_token !== "string") return null;
  const { payload } = await jwtVerify(grant.id_token, appleKeys, { issuer: appleIssuer, audience: clientId, algorithms: ["RS256"] });
  const ownsGrant = user.identities?.some((identity) => identity.provider === "apple" &&
    (identity.identity_data?.sub ?? identity.id) === payload.sub);
  return ownsGrant ? { user_id: user.id, client_id: clientId, refresh_token: token, grant_version: crypto.randomUUID() } : null;
}

// Avatar uploads use the caller's UUID as their first folder. Use Storage API to remove the actual bytes.
async function removeAvatars(avatars: ReturnType<typeof createClient>["storage"], folder: string) {
  const bucket = avatars.from("avatars");
  const pending = [folder];
  while (pending.length) {
    const prefix = pending.pop()!;
    const files: string[] = [];
    for (let offset = 0; ; offset += 100) {
      const { data, error } = await bucket.list(prefix, { limit: 100, offset, sortBy: { column: "name", order: "asc" } });
      if (error) throw error;
      for (const entry of data) {
        const path = `${prefix}/${entry.name}`;
        if (entry.id) files.push(path);
        else pending.push(path);
      }
      if (data.length < 100) break;
    }
    for (let offset = 0; offset < files.length; offset += 100) {
      const { error } = await bucket.remove(files.slice(offset, offset + 100));
      if (error) throw error;
    }
  }
}

const ALLOWED_ORIGINS = new Set([
  "https://upword-web.upword-web.workers.dev",
  "https://upword.id",
  "https://www.upword.id",
  "https://app.upword.id",
  "capacitor://localhost",
  "ionic://localhost",
  "http://localhost",
  "http://localhost:5173",
  "http://localhost:5175",
  "http://127.0.0.1:5175",
]);

Deno.serve(async (request) => {
  const origin = request.headers.get("Origin");
  const allowedOrigin =
    origin && ALLOWED_ORIGINS.has(origin)
      ? origin
      : "https://upword-web.upword-web.workers.dev";
  const headers = {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
    "Cache-Control": "no-store",
  };
  const json = (status: number, body: object) => Response.json(body, { status, headers });
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "POST") return json(405, { error: "method_not_allowed" });

  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json(401, { error: "unauthorized" });
  const caller = createClient(url, anonKey, { auth, global: { headers: { Authorization: authorization } } });
  const { data: { user }, error: authError } = await caller.auth.getUser(authorization.slice(7));
  if (authError || !user) return json(401, { error: "unauthorized" });

  try {
    const body = await request.json();
    const admin = createClient(url, serviceRole, { auth });
    const grants = () => admin.from("apple_account_grants");
    if (body?.action === "register_apple") {
      if (!user.identities?.some(({ provider }) => provider === "apple")) return json(403, { error: "apple_identity_required" });
      const grant = await verifyAppleGrant(user, body);
      if (!grant) return json(400, { error: "invalid_apple_grant" });
      const { error } = await grants().upsert(grant, { onConflict: "user_id,client_id" });
      if (error) throw error;
      return json(200, { stored: true });
    }

    if (body?.action !== "delete_account") return json(400, { error: "invalid_action" });
    const { data: saved, error } = await grants().select("client_id,refresh_token,grant_version").eq("user_id", user.id);
    if (error) throw error;
    for (const grant of saved) {
      const response = await appleRequest("revoke", grant.client_id, {
        token: grant.refresh_token, token_type_hint: "refresh_token",
      });
      if (!response.ok) return json(502, { error: "apple_revocation_failed" });
    }
    await removeAvatars(admin.storage, user.id);
    for (const grant of saved) {
      const { error } = await grants().delete().eq("user_id", user.id)
        .eq("client_id", grant.client_id).eq("grant_version", grant.grant_version);
      if (error) throw error;
    }
    const { error: deletionError } = await caller.rpc("delete_user_account");
    if (deletionError) throw deletionError;
    return json(200, { deleted: true, appleGrantMissing: saved.length === 0 && user.identities?.some(({ provider }) => provider === "apple") });
  } catch (err) {
    console.error("[account-deletion] request failed:", err instanceof Error ? err.message : "unknown_error");
    return json(500, { error: "account_request_failed" });
  }
});
