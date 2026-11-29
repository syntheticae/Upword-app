import fs from "node:fs";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const setGhSecret = args.includes("--set-gh-secret");
const profilePath = args.find((arg) => !arg.startsWith("--"));

if (!profilePath || !fs.existsSync(profilePath)) {
  console.error("Usage: node scripts/verify-provisioning-profile.mjs <path-to.mobileprovision> [--set-gh-secret]");
  process.exit(1);
}

const rawBytes = fs.readFileSync(profilePath);
const latin = rawBytes.toString("latin1");
const plistMatch = latin.match(/<plist[\s\S]*?<\/plist>/);

if (!plistMatch) {
  console.error("Could not extract XML plist payload from provisioning profile.");
  process.exit(1);
}

const plist = plistMatch[0];
const readStringKey = (key) => {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = plist.match(new RegExp(`<key>${escaped}</key>\\s*<string>([^<]+)</string>`));
  return match ? match[1].trim() : "";
};

const readArrayKey = (key) => {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = plist.match(new RegExp(`<key>${escaped}</key>\\s*<array>([\\s\\S]*?)</array>`));
  if (!match) return [];
  return [...match[1].matchAll(/<string>([^<]+)<\/string>/g)].map((m) => m[1].trim());
};

const name = readStringKey("Name");
const uuid = readStringKey("UUID");
const appId = readStringKey("application-identifier");
const appGroups = readArrayKey("com.apple.security.application-groups");
const appleSignIn = readArrayKey("com.apple.developer.applesignin");

const errors = [];
if (appId !== "VU4PP3SY5B.com.syntheticae.upword") {
  errors.push(`Unexpected application-identifier: "${appId || "(missing)"}" (expected VU4PP3SY5B.com.syntheticae.upword)`);
}
if (!appGroups.includes("group.com.syntheticae.upword")) {
  errors.push(`Missing App Group group.com.syntheticae.upword (found: ${appGroups.join(", ") || "none"})`);
}
if (!appleSignIn.includes("Default")) {
  errors.push(`Missing Sign In with Apple entitlement Default (found: ${appleSignIn.join(", ") || "none"})`);
}

console.log(`Profile Name : ${name || "(unknown)"}`);
console.log(`Profile UUID : ${uuid || "(unknown)"}`);
console.log(`App ID       : ${appId || "(missing)"}`);
console.log(`App Groups   : ${appGroups.join(", ") || "(none)"}`);
console.log(`Apple SignIn : ${appleSignIn.join(", ") || "(none)"}`);

if (errors.length > 0) {
  console.error("\nProvisioning profile verification FAILED:");
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log("\nProvisioning profile verified cleanly for Upword CI.");

if (setGhSecret) {
  const base64 = rawBytes.toString("base64");
  const res = spawnSync("gh", ["secret", "set", "APPLE_PROVISION_PROFILE_BASE64", "-R", "syntheticae/Upword-app"], {
    input: base64,
    stdio: ["pipe", "inherit", "inherit"],
  });
  if (res.status !== 0) {
    console.error(`Failed to update GitHub secret (exit ${res.status}).`);
    process.exit(res.status || 1);
  }
  console.log("Updated GitHub secret APPLE_PROVISION_PROFILE_BASE64 on syntheticae/Upword-app.");
}
