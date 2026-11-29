import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const accessToken = (process.env.SUPABASE_ACCESS_TOKEN || "").trim();
const projectRef = (process.env.SUPABASE_PROJECT_REF || "qzgztpmidwbkvukmsdsf").trim();
const googleServerClientId = (
  process.env.VITE_GOOGLE_SERVER_CLIENT_ID ||
  "213675821262-hua94og9vm40jdc97n33oenmof6kgfi1.apps.googleusercontent.com"
).trim();
const googleIosClientId = (process.env.VITE_GOOGLE_IOS_CLIENT_ID || "").trim();
const appleKeyId = (process.env.APPLE_SIGN_IN_KEY_ID || "").trim();
const appleTeamId = (process.env.APPLE_SIGN_IN_TEAM_ID || "VU4PP3SY5B").trim();
const appleWebClientId = (process.env.APPLE_SIGN_IN_WEB_CLIENT_ID || "com.syntheticae.upword.web").trim();
const appleKeyPath = (process.env.APPLE_SIGN_IN_KEY_PATH || "").trim();
const rawAppleKey = process.env.APPLE_SIGN_IN_PRIVATE_KEY
  ? process.env.APPLE_SIGN_IN_PRIVATE_KEY.replace(/\\n/g, "\n").trim()
  : appleKeyPath && fs.existsSync(appleKeyPath)
    ? fs.readFileSync(appleKeyPath, "utf8").trim()
    : "";

if (!accessToken) {
  console.error("Missing required SUPABASE_ACCESS_TOKEN environment variable.");
  process.exit(1);
}

const API_BASE = `https://api.supabase.com/v1/projects/${projectRef}`;

async function supabaseManagement(method, endpoint, body) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`Supabase API ${method} ${endpoint} failed (${response.status}): ${text}`);
  }
  return text ? JSON.parse(text) : null;
}

function encodeBase64Url(input) {
  return Buffer.from(input).toString("base64url");
}

function createAppleClientSecretJwt({ pem, keyId, teamId, clientId }) {
  const now = Math.floor(Date.now() / 1000);
  const header = encodeBase64Url(JSON.stringify({ alg: "ES256", kid: keyId, typ: "JWT" }));
  const payload = encodeBase64Url(
    JSON.stringify({
      iss: teamId,
      iat: now,
      exp: now + 15552000, // 180 days (Apple max is 6 months)
      aud: "https://appleid.apple.com",
      sub: clientId,
    }),
  );
  const signingInput = `${header}.${payload}`;
  const signature = crypto
    .sign("sha256", Buffer.from(signingInput), {
      key: pem,
      dsaEncoding: "ieee-p1363",
    })
    .toString("base64url");
  return `${signingInput}.${signature}`;
}

function mergeCsv(existing, additions) {
  const set = new Set(
    String(existing || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  );
  for (const entry of additions) {
    if (entry && entry.trim()) set.add(entry.trim());
  }
  return [...set].join(",");
}

async function main() {
  console.log(`1/4 Applying SQL migration to Supabase project ${projectRef}...`);
  const migrationPath = path.join(
    ROOT,
    "supabase",
    "migrations",
    "20261129071019_auth_account_deletion_and_vault_handoff.sql",
  );
  const sql = fs.readFileSync(migrationPath, "utf8");
  await supabaseManagement("POST", "/database/query", { query: sql });
  console.log("    Migration applied.");

  if (rawAppleKey && appleKeyId) {
    console.log("2/4 Uploading Apple Sign-In Edge Function secrets...");
    await supabaseManagement("POST", "/secrets", [
      { name: "APPLE_SIGN_IN_PRIVATE_KEY", value: rawAppleKey },
      { name: "APPLE_SIGN_IN_KEY_ID", value: appleKeyId },
      { name: "APPLE_SIGN_IN_TEAM_ID", value: appleTeamId },
      { name: "APPLE_SIGN_IN_WEB_CLIENT_ID", value: appleWebClientId },
    ]);
    console.log("    Edge Function secrets updated.");
  } else {
    console.log("2/4 Skipping Apple secrets (APPLE_SIGN_IN_PRIVATE_KEY/PATH or APPLE_SIGN_IN_KEY_ID not set).");
  }

  console.log("3/4 Deploying Edge Function account-deletion (--no-verify-jwt)...");
  const deploy = spawnSync(
    process.platform === "win32" ? "npx.cmd" : "npx",
    ["supabase", "functions", "deploy", "account-deletion", "--project-ref", projectRef, "--no-verify-jwt", "--yes"],
    {
      cwd: ROOT,
      stdio: "inherit",
      env: { ...process.env, SUPABASE_ACCESS_TOKEN: accessToken },
      shell: process.platform === "win32",
    },
  );
  if (deploy.status !== 0) {
    throw new Error(`Supabase function deploy failed with exit code ${deploy.status}`);
  }

  console.log("4/4 Updating Supabase Auth URLs, templates, and social providers...");
  const current = await supabaseManagement("GET", "/config/auth");
  const templatesDir = path.join(ROOT, "supabase", "email-templates");
  const readTemplate = (name) => fs.readFileSync(path.join(templatesDir, name), "utf8");

  const requiredRedirects = [
    "https://upword-web.upword-web.workers.dev/login",
    "https://upword-web.upword-web.workers.dev/login/apple",
    "com.syntheticae.upword://auth/callback",
    "upword://auth/callback",
    "http://localhost:5175/login",
    "http://localhost:5175/login/apple",
  ];

  const patch = {
    site_url: "https://upword-web.upword-web.workers.dev",
    uri_allow_list: mergeCsv(current.uri_allow_list, requiredRedirects),
    mailer_autoconfirm: false,
    mailer_subjects_confirmation: "Konfirmasi Akun Upword Anda",
    mailer_templates_confirmation_content: readTemplate("confirm-signup.html"),
    mailer_subjects_recovery: "Atur Ulang Kata Sandi Upword",
    mailer_templates_recovery_content: readTemplate("reset-password.html"),
    mailer_subjects_magic_link: "Kode Masuk Sekali Pakai Upword",
    mailer_templates_magic_link_content: readTemplate("magic-link.html"),
    mailer_subjects_email_change: "Konfirmasi Perubahan Email Upword",
    mailer_templates_email_change_content: readTemplate("change-email.html"),
  };

  if (googleIosClientId) {
    const existingAdditional = String(current.external_google_additional_client_ids || "")
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s && s !== googleServerClientId);
    patch.external_google_additional_client_ids = mergeCsv(existingAdditional.join(","), [googleIosClientId]);
  }

  if (rawAppleKey && appleKeyId) {
    const appleJwt = createAppleClientSecretJwt({
      pem: rawAppleKey,
      keyId: appleKeyId,
      teamId: appleTeamId,
      clientId: appleWebClientId,
    });
    patch.external_apple_enabled = true;
    patch.external_apple_client_id = appleWebClientId;
    patch.external_apple_additional_client_ids = "com.syntheticae.upword";
    patch.external_apple_secret = appleJwt;
  }

  await supabaseManagement("PATCH", "/config/auth", patch);
  console.log("Done! Supabase Auth, migration, templates, and Edge Function are configured.");
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
