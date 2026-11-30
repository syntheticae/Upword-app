import { createClient } from "npm:@supabase/supabase-js@2.119.2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const WEBHOOK_SECRET = Deno.env.get("REVENUECAT_WEBHOOK_SECRET") ?? "";
const PRO_ENTITLEMENT_ID = Deno.env.get("REVENUECAT_PRO_ENTITLEMENT_ID") ?? "Upword Pro";

const auth = { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const ACTIVE_EVENTS = new Set([
  "INITIAL_PURCHASE",
  "RENEWAL",
  "UNCANCELLATION",
  "PRODUCT_CHANGE",
  "NON_RENEWING_PURCHASE",
  "TEMPORARY_ENTITLEMENT_GRANT",
]);

const REVOKE_EVENTS = new Set(["EXPIRATION"]);

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

Deno.serve(async (request) => {
  const headers = { "Content-Type": "application/json", "Cache-Control": "no-store" };
  const json = (status: number, body: object) => Response.json(body, { status, headers });

  if (request.method !== "POST") return json(405, { error: "method_not_allowed" });
  if (!WEBHOOK_SECRET) {
    console.error("[revenuecat-webhook] REVENUECAT_WEBHOOK_SECRET not configured");
    return json(500, { error: "webhook_not_configured" });
  }

  const rawAuth = request.headers.get("Authorization") ?? "";
  const token = rawAuth.startsWith("Bearer ") ? rawAuth.slice(7).trim() : rawAuth.trim();
  if (!constantTimeEqual(token, WEBHOOK_SECRET)) {
    return json(401, { error: "unauthorized" });
  }

  try {
    const payload = await request.json();
    const event = payload?.event;
    if (!event || typeof event !== "object") {
      return json(400, { error: "invalid_payload" });
    }

    const eventType = String(event.type ?? "").toUpperCase();
    const candidateIds: string[] = [
      typeof event.app_user_id === "string" ? event.app_user_id : "",
      ...(Array.isArray(event.aliases) ? event.aliases.filter((x: unknown) => typeof x === "string") : []),
    ];
    const userId = candidateIds.find((id) => UUID_RE.test(id));
    if (!userId) {
      return json(200, { ignored: true, reason: "anonymous_app_user_id" });
    }

    const entitlementIds: string[] = Array.isArray(event.entitlement_ids)
      ? event.entitlement_ids.map(String)
      : event.entitlement_id
        ? [String(event.entitlement_id)]
        : [];
    const targetsPro =
      entitlementIds.length === 0 ||
      entitlementIds.some((id) => id.toLowerCase() === PRO_ENTITLEMENT_ID.toLowerCase() || id.toLowerCase().includes("pro"));

    if (!targetsPro) {
      return json(200, { ignored: true, reason: "non_pro_entitlement" });
    }

    const expiresMs = typeof event.expiration_at_ms === "number" ? event.expiration_at_ms : null;
    const expiryIso = expiresMs ? new Date(expiresMs).toISOString() : null;

    let nextIsPremium: boolean | null = null;
    if (ACTIVE_EVENTS.has(eventType)) {
      nextIsPremium = !expiresMs || expiresMs > Date.now();
    } else if (REVOKE_EVENTS.has(eventType)) {
      nextIsPremium = false;
    } else if (eventType === "CANCELLATION" || eventType === "BILLING_ISSUE") {
      // User retains access until expiration_at_ms
      nextIsPremium = expiresMs ? expiresMs > Date.now() : false;
    }

    if (nextIsPremium === null) {
      return json(200, { ignored: true, eventType });
    }

    const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, { auth });
    const { error } = await admin
      .from("profiles")
      .update({
        tier: nextIsPremium ? "Pro" : "Starter",
        is_premium: nextIsPremium,
        premium_expiry_date: nextIsPremium ? expiryIso : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (error) {
      console.error("[revenuecat-webhook] profile update failed:", error.code, error.message);
      return json(500, { error: "profile_update_failed" });
    }

    return json(200, { updated: true, eventType, isPro: nextIsPremium });
  } catch (err) {
    console.error("[revenuecat-webhook] unhandled error:", err instanceof Error ? err.message : String(err));
    return json(500, { error: "webhook_processing_failed" });
  }
});
