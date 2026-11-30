import { createClient } from "npm:@supabase/supabase-js@2.119.2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY")!;
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const REVENUECAT_SECRET_KEY = Deno.env.get("REVENUECAT_SECRET_API_KEY") ?? "";
const PRO_ENTITLEMENT_ID = Deno.env.get("REVENUECAT_PRO_ENTITLEMENT_ID") ?? "Upword Pro";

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

const auth = { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false };

function corsHeaders(origin: string | null): Record<string, string> {
  const allowed = origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://upword-web.upword-web.workers.dev";
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
    "Cache-Control": "no-store",
  };
}

Deno.serve(async (request) => {
  const headers = corsHeaders(request.headers.get("Origin"));
  const json = (status: number, body: object) => Response.json(body, { status, headers });

  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "POST") return json(405, { error: "method_not_allowed" });

  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json(401, { error: "unauthorized" });

  const caller = createClient(SUPABASE_URL, ANON_KEY, {
    auth,
    global: { headers: { Authorization: authorization } },
  });
  const { data: { user }, error: authError } = await caller.auth.getUser(authorization.slice(7));
  if (authError || !user) return json(401, { error: "unauthorized" });

  if (!REVENUECAT_SECRET_KEY) {
    console.error("[sync-entitlement] REVENUECAT_SECRET_API_KEY not configured");
    return json(503, { error: "entitlement_sync_unavailable" });
  }

  try {
    const rcRes = await fetch(
      `https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(user.id)}`,
      {
        headers: {
          Authorization: `Bearer ${REVENUECAT_SECRET_KEY}`,
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!rcRes.ok) {
      console.error("[sync-entitlement] RevenueCat API error:", rcRes.status);
      return json(502, { error: "revenuecat_lookup_failed" });
    }

    const rcData = await rcRes.json();
    const entitlements = (rcData?.subscriber?.entitlements ?? {}) as Record<
      string,
      { expires_date?: string | null }
    >;

    const now = Date.now();
    let isPro = false;
    let expiryDate: string | null = null;

    for (const [key, ent] of Object.entries(entitlements)) {
      if (key.toLowerCase() !== PRO_ENTITLEMENT_ID.toLowerCase() && !key.toLowerCase().includes("pro")) {
        continue;
      }
      if (!ent?.expires_date) {
        isPro = true;
        expiryDate = null;
        break;
      }
      const expMs = Date.parse(ent.expires_date);
      if (!Number.isNaN(expMs) && expMs > now) {
        isPro = true;
        expiryDate = ent.expires_date;
        break;
      }
    }

    const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, { auth });
    const { error: updateErr } = await admin
      .from("profiles")
      .update({
        tier: isPro ? "Pro" : "Starter",
        is_premium: isPro,
        premium_expiry_date: expiryDate,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (updateErr) {
      console.error("[sync-entitlement] profile update failed:", updateErr.code, updateErr.message);
      return json(500, { error: "profile_update_failed" });
    }

    return json(200, {
      synced: true,
      isPro,
      tier: isPro ? "Pro" : "Starter",
      expiryDate,
    });
  } catch (err) {
    console.error("[sync-entitlement] unhandled error:", err instanceof Error ? err.message : String(err));
    return json(500, { error: "sync_failed" });
  }
});
