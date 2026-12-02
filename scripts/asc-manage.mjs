import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const API_BASE = "https://api.appstoreconnect.apple.com";

function env(name, fallback = "") {
  const value = process.env[name];
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed || fallback;
}

function decodePrivateKey(raw) {
  if (!raw) throw new Error("Missing APPSTORE_API_KEY_BASE64");
  const normalized = raw.includes("BEGIN PRIVATE KEY")
    ? raw
    : Buffer.from(raw, "base64").toString("utf8");
  if (!normalized.includes("BEGIN PRIVATE KEY")) {
    throw new Error("Decoded private key does not contain PEM header");
  }
  return normalized.trim() + "\n";
}

function createJwtGenerator(keyId, issuerId, pemKey) {
  let cachedToken = "";
  let cachedUntilSec = 0;

  return () => {
    const nowSec = Math.floor(Date.now() / 1000);
    if (cachedToken && nowSec < cachedUntilSec - 120) {
      return cachedToken;
    }
    const header = Buffer.from(
      JSON.stringify({ alg: "ES256", kid: keyId, typ: "JWT" }),
    ).toString("base64url");
    const exp = nowSec + 900;
    const payload = Buffer.from(
      JSON.stringify({
        iss: issuerId,
        iat: nowSec,
        exp,
        aud: "appstoreconnect-v1",
      }),
    ).toString("base64url");
    const unsigned = `${header}.${payload}`;
    const signature = crypto
      .sign("sha256", Buffer.from(unsigned, "utf8"), {
        key: pemKey,
        dsaEncoding: "ieee-p1363",
      })
      .toString("base64url");
    cachedToken = `${unsigned}.${signature}`;
    cachedUntilSec = exp;
    return cachedToken;
  };
}

class AscClient {
  constructor(getToken) {
    this.getToken = getToken;
  }

  async request(method, urlPath, body) {
    const url = urlPath.startsWith("http") ? urlPath : `${API_BASE}${urlPath}`;
    const headers = {
      Authorization: `Bearer ${this.getToken()}`,
      Accept: "application/json",
    };
    const init = { method, headers };
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(body);
    }
    const res = await fetch(url, init);
    const text = await res.text();
    let json = null;
    if (text) {
      try {
        json = JSON.parse(text);
      } catch {
        json = { raw: text };
      }
    }
    if (!res.ok) {
      const err = new Error(`ASC ${method} ${urlPath} failed (${res.status}): ${JSON.stringify(json)}`);
      err.status = res.status;
      err.body = json;
      throw err;
    }
    return json;
  }
}

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

function normalizeVersion(v) {
  return String(v || "")
    .trim()
    .replace(/(?:\.0)+$/, "");
}

async function inspectApp(asc, appId, marketingVersion) {
  console.log(`\n=== Inspecting App ID ${appId} (target ${marketingVersion}) ===`);

  const versionsRes = await asc.request(
    "GET",
    `/v1/apps/${appId}/appStoreVersions?filter[platform]=IOS&include=build,appStoreVersionLocalizations,appStoreReviewDetail&limit=20`,
  );
  const includedByKey = new Map();
  for (const item of versionsRes?.included ?? []) {
    includedByKey.set(`${item.type}:${item.id}`, item);
  }

  for (const v of versionsRes?.data ?? []) {
    const buildRel = v.relationships?.build?.data;
    const attachedBuild = buildRel ? includedByKey.get(`builds:${buildRel.id}`) : null;
    const detailRel = v.relationships?.appStoreReviewDetail?.data;
    const detail = detailRel ? includedByKey.get(`appStoreReviewDetails:${detailRel.id}`) : null;
    console.log(
      `Version ${v.attributes?.versionString} [${v.id}] state=${v.attributes?.appStoreState} build=${attachedBuild?.attributes?.version ?? "none"} (${attachedBuild?.attributes?.processingState ?? "-"})`,
    );
    if (detail) {
      console.log(
        `  ReviewDetail [${detail.id}]: email=${detail.attributes?.contactEmail ?? ""} phone=${detail.attributes?.contactPhone ?? ""} demoRequired=${detail.attributes?.demoAccountRequired} notesLen=${(detail.attributes?.notes ?? "").length}`,
      );
    }

    if (
      normalizeVersion(v.attributes?.versionString) === normalizeVersion(marketingVersion) ||
      (versionsRes?.data ?? []).length === 1
    ) {
      const locsRes = await asc.request(
        "GET",
        `/v1/appStoreVersions/${v.id}/appStoreVersionLocalizations?limit=50`,
      );
      for (const loc of locsRes?.data ?? []) {
        const desc = String(loc.attributes?.description ?? "");
        const whatsNew = String(loc.attributes?.whatsNew ?? "");
        const hasEula = /stdeula|\/terms/i.test(desc);
        console.log(
          `  Locale ${loc.attributes?.locale} [${loc.id}]: descLen=${desc.length} whatsNewLen=${whatsNew.length} hasEulaInDesc=${hasEula} supportUrl=${loc.attributes?.supportUrl ?? ""} marketingUrl=${loc.attributes?.marketingUrl ?? ""}`,
        );
        const setsRes = await asc.request(
          "GET",
          `/v1/appStoreVersionLocalizations/${loc.id}/appScreenshotSets?include=appScreenshots&limit=50`,
        );
        const shotsById = new Map(
          (setsRes?.included ?? [])
            .filter((x) => x.type === "appScreenshots")
            .map((x) => [x.id, x]),
        );
        for (const set of setsRes?.data ?? []) {
          const shotRefs = set.relationships?.appScreenshots?.data ?? [];
          console.log(
            `    ScreenshotSet [${set.id}] type=${set.attributes?.screenshotDisplayType} count=${shotRefs.length}`,
          );
          for (const ref of shotRefs) {
            const shot = shotsById.get(ref.id);
            if (!shot) continue;
            const img = shot.attributes?.imageAsset;
            console.log(
              `      - ${shot.attributes?.fileName} (${img?.width ?? "?"}x${img?.height ?? "?"}) state=${shot.attributes?.assetDeliveryState?.state ?? "?"}`,
            );
          }
        }
      }
    }
  }

  const buildsRes = await asc.request(
    "GET",
    `/v1/builds?filter[app]=${appId}&sort=-uploadedDate&limit=8&include=preReleaseVersion`,
  );
  const preById = new Map(
    (buildsRes?.included ?? [])
      .filter((x) => x.type === "preReleaseVersions")
      .map((x) => [x.id, x]),
  );
  console.log("\nRecent Builds:");
  for (const b of buildsRes?.data ?? []) {
    const preRef = b.relationships?.preReleaseVersion?.data;
    const pre = preRef ? preById.get(preRef.id) : null;
    console.log(
      `  Build ${pre?.attributes?.version ?? "?"} (${b.attributes?.version}) [${b.id}] state=${b.attributes?.processingState} uploaded=${b.attributes?.uploadedDate}`,
    );
  }

  const subsRes = await asc.request(
    "GET",
    `/v1/apps/${appId}/reviewSubmissions?filter[platform]=IOS&include=items&limit=20`,
  );
  const subItemsById = new Map(
    (subsRes?.included ?? [])
      .filter((x) => x.type === "reviewSubmissionItems")
      .map((x) => [x.id, x]),
  );
  console.log("\nReview Submissions:");
  for (const s of subsRes?.data ?? []) {
    console.log(
      `  Submission [${s.id}] state=${s.attributes?.state} submittedDate=${s.attributes?.submittedDate ?? "-"}`,
    );
    for (const ref of s.relationships?.items?.data ?? []) {
      const item = subItemsById.get(ref.id);
      if (!item) continue;
      const relSummary = Object.entries(item.relationships ?? {})
        .filter(([, v]) => v?.data)
        .map(([k, v]) => `${k}:${v.data.type}=${v.data.id}`)
        .join(", ");
      console.log(`    Item [${item.id}] state=${item.attributes?.state} (${relSummary})`);
    }
  }

  try {
    const groupsRes = await asc.request(
      "GET",
      `/v1/apps/${appId}/subscriptionGroups?include=subscriptions&limit=20`,
    );
    console.log("\nSubscription Groups:");
    for (const item of groupsRes?.included ?? []) {
      if (item.type === "subscriptions") {
        console.log(
          `  Subscription ${item.attributes?.productId} [${item.id}] state=${item.attributes?.state}`,
        );
      }
    }
    const iapRes = await asc.request("GET", `/v1/apps/${appId}/inAppPurchasesV2?limit=20`);
    for (const item of iapRes?.data ?? []) {
      console.log(`  IAP ${item.attributes?.productId} [${item.id}] state=${item.attributes?.state}`);
    }
  } catch (err) {
    console.log("  Note: could not list subscriptions/IAPs:", err.message);
  }
}

async function waitForValidBuild(asc, appId, buildNumber, marketingVersion) {
  console.log(`\nWaiting for build ${marketingVersion} (${buildNumber}) to become VALID...`);
  const deadline = Date.now() + 20 * 60 * 1000;
  while (Date.now() < deadline) {
    const res = await asc.request(
      "GET",
      `/v1/builds?filter[app]=${appId}&filter[version]=${encodeURIComponent(buildNumber)}&include=preReleaseVersion&limit=10`,
    );
    const preById = new Map(
      (res?.included ?? [])
        .filter((x) => x.type === "preReleaseVersions")
        .map((x) => [x.id, x]),
    );
    const matched = (res?.data ?? []).find((b) => {
      const preId = b.relationships?.preReleaseVersion?.data?.id;
      const ver = preId ? preById.get(preId)?.attributes?.version : null;
      return (
        !marketingVersion ||
        !ver ||
        normalizeVersion(ver) === normalizeVersion(marketingVersion)
      );
    });
    if (matched) {
      const state = matched.attributes?.processingState;
      console.log(`  Found build [${matched.id}] processingState=${state}`);
      if (state === "VALID") return matched;
      if (state === "INVALID" || state === "FAILED") {
        throw new Error(`Build ${marketingVersion} (${buildNumber}) entered terminal state ${state}`);
      }
    } else {
      console.log(`  Build ${marketingVersion} (${buildNumber}) not visible yet, retrying in 20s...`);
    }
    await delay(20_000);
  }
  throw new Error(`Timed out waiting for build ${marketingVersion} (${buildNumber}) to become VALID`);
}

async function uploadIpadScreenshots(asc, localizationId, screenshotDir) {
  const files = fs
    .readdirSync(screenshotDir)
    .filter((f) => f.toLowerCase().endsWith(".png"))
    .sort();
  if (files.length === 0) {
    throw new Error(`No PNG screenshots found in ${screenshotDir}`);
  }

  const setsRes = await asc.request(
    "GET",
    `/v1/appStoreVersionLocalizations/${localizationId}/appScreenshotSets?include=appScreenshots&limit=50`,
  );
  let targetSet = (setsRes?.data ?? []).find(
    (s) => s.attributes?.screenshotDisplayType === "APP_IPAD_PRO_3GEN_129",
  );

  if (targetSet) {
    const existingIds = (targetSet.relationships?.appScreenshots?.data ?? []).map((x) => x.id);
    for (const oldId of existingIds) {
      console.log(`  Deleting stale iPad screenshot [${oldId}] from set [${targetSet.id}]...`);
      await asc.request("DELETE", `/v1/appScreenshots/${oldId}`);
    }
  } else {
    console.log(`  Creating APP_IPAD_PRO_3GEN_129 screenshot set for localization [${localizationId}]...`);
    const created = await asc.request("POST", "/v1/appScreenshotSets", {
      data: {
        type: "appScreenshotSets",
        attributes: { screenshotDisplayType: "APP_IPAD_PRO_3GEN_129" },
        relationships: {
          appStoreVersionLocalization: {
            data: { type: "appStoreVersionLocalizations", id: localizationId },
          },
        },
      },
    });
    targetSet = created.data;
  }

  for (const fileName of files) {
    const fullPath = path.join(screenshotDir, fileName);
    const buf = fs.readFileSync(fullPath);
    const md5Hex = crypto.createHash("md5").update(buf).digest("hex");

    console.log(`  Reserving screenshot upload: ${fileName} (${buf.length} bytes)...`);
    const reserve = await asc.request("POST", "/v1/appScreenshots", {
      data: {
        type: "appScreenshots",
        attributes: { fileName, fileSize: buf.length },
        relationships: {
          appScreenshotSet: {
            data: { type: "appScreenshotSets", id: targetSet.id },
          },
        },
      },
    });
    const shotId = reserve.data.id;
    const ops = reserve.data.attributes?.uploadOperations ?? [];
    if (ops.length === 0) {
      throw new Error(`No uploadOperations returned for ${fileName}`);
    }

    for (const op of ops) {
      const slice = buf.subarray(op.offset, op.offset + op.length);
      const headers = {};
      for (const h of op.requestHeaders ?? []) {
        headers[h.name] = h.value;
      }
      const putRes = await fetch(op.url, {
        method: op.method || "PUT",
        headers,
        body: slice,
      });
      if (!putRes.ok) {
        const errText = await putRes.text().catch(() => "");
        throw new Error(`Upload chunk failed for ${fileName} (${putRes.status}): ${errText}`);
      }
    }

    await asc.request("PATCH", `/v1/appScreenshots/${shotId}`, {
      data: {
        type: "appScreenshots",
        id: shotId,
        attributes: {
          uploaded: true,
          sourceFileChecksum: md5Hex,
        },
      },
    });

    for (let attempt = 0; attempt < 12; attempt += 1) {
      const check = await asc.request("GET", `/v1/appScreenshots/${shotId}`);
      const delivery = check.data?.attributes?.assetDeliveryState;
      if (delivery?.state === "COMPLETE") {
        console.log(`  Uploaded ${fileName} [${shotId}] -> COMPLETE`);
        break;
      }
      if (delivery?.state === "FAILED") {
        throw new Error(`Screenshot ${fileName} failed processing: ${JSON.stringify(delivery.errors)}`);
      }
      if (attempt === 11) {
        console.log(`  Uploaded ${fileName} [${shotId}] -> state=${delivery?.state ?? "PENDING"}`);
      } else {
        await delay(3000);
      }
    }
  }
}

async function updateAndSubmit(
  asc,
  appId,
  marketingVersion,
  buildNumber,
  uploadScreenshots,
  submitForReview,
  whatsNewText,
  cancelActiveReview = false,
) {
  if (!buildNumber) throw new Error("ASC_BUILD_NUMBER is required for update_and_submit");

  const versionsRes = await asc.request(
    "GET",
    `/v1/apps/${appId}/appStoreVersions?filter[platform]=IOS&limit=20`,
  );
  const editableStates = new Set([
    "PREPARE_FOR_SUBMISSION",
    "REJECTED",
    "DEVELOPER_REJECTED",
    "INVALID_BINARY",
  ]);
  const normTarget = normalizeVersion(marketingVersion);
  let targetVersion =
    (versionsRes?.data ?? []).find(
      (v) =>
        normalizeVersion(v.attributes?.versionString) === normTarget &&
        editableStates.has(v.attributes?.appStoreState),
    ) ??
    (versionsRes?.data ?? []).find((v) => editableStates.has(v.attributes?.appStoreState));

  if (!targetVersion) {
    const blocking = (versionsRes?.data ?? []).find((v) =>
      ["WAITING_FOR_REVIEW", "IN_REVIEW", "PENDING_DEVELOPER_RELEASE"].includes(v.attributes?.appStoreState),
    );
    if (blocking) {
      const blockingState = blocking.attributes?.appStoreState;
      const canWithdraw =
        cancelActiveReview &&
        (blockingState === "WAITING_FOR_REVIEW" || blockingState === "IN_REVIEW");
      if (!canWithdraw) {
        throw new Error(
          `Version ${blocking.attributes?.versionString} [${blocking.id}] is currently ${blockingState}. Wait for App Review result before migrating App Store version to ${marketingVersion}.`,
        );
      }

      console.log(
        `\nWithdrawing active ${blockingState} submission for version ${blocking.attributes?.versionString} [${blocking.id}]...`,
      );
      const subsRes = await asc.request(
        "GET",
        `/v1/apps/${appId}/reviewSubmissions?filter[platform]=IOS&limit=20`,
      );
      const activeSub = (subsRes?.data ?? []).find((s) =>
        ["WAITING_FOR_REVIEW", "IN_REVIEW", "SUBMITTED"].includes(s.attributes?.state),
      );
      if (!activeSub) {
        throw new Error(
          `No active reviewSubmission found to cancel for ${blocking.attributes?.versionString} (${blockingState}).`,
        );
      }
      await asc.request("PATCH", `/v1/reviewSubmissions/${activeSub.id}`, {
        data: {
          type: "reviewSubmissions",
          id: activeSub.id,
          attributes: { canceled: true },
        },
      });
      console.log(`Canceled reviewSubmission [${activeSub.id}]. Waiting for editable version state...`);

      for (let attempt = 0; attempt < 24; attempt += 1) {
        const refreshed = await asc.request("GET", `/v1/appStoreVersions/${blocking.id}`);
        const state = refreshed?.data?.attributes?.appStoreState;
        console.log(`  Version [${blocking.id}] state=${state}`);
        if (editableStates.has(state)) {
          targetVersion = refreshed.data;
          break;
        }
        await delay(5000);
      }
      if (!targetVersion) {
        throw new Error(
          `Timed out waiting for version ${blocking.attributes?.versionString} [${blocking.id}] to enter an editable state after canceling submission [${activeSub.id}].`,
        );
      }
    } else {
      console.log(`\nCreating new iOS appStoreVersion ${marketingVersion}...`);
      const created = await asc.request("POST", "/v1/appStoreVersions", {
        data: {
          type: "appStoreVersions",
          attributes: { platform: "IOS", versionString: marketingVersion },
          relationships: { app: { data: { type: "apps", id: appId } } },
        },
      });
      targetVersion = created.data;
    }
  }
  console.log(
    `\nTarget AppStoreVersion ${targetVersion.attributes?.versionString} [${targetVersion.id}] currentState=${targetVersion.attributes?.appStoreState}`,
  );

  const build = await waitForValidBuild(asc, appId, buildNumber, marketingVersion);
  const patchPayload = {
    data: {
      type: "appStoreVersions",
      id: targetVersion.id,
      ...(normalizeVersion(targetVersion.attributes?.versionString) !== normTarget
        ? { attributes: { versionString: marketingVersion } }
        : {}),
      relationships: {
        build: {
          data: { type: "builds", id: build.id },
        },
      },
    },
  };
  console.log(`Attaching build [${build.id}] (${marketingVersion} #${buildNumber}) to version [${targetVersion.id}]...`);
  await asc.request("PATCH", `/v1/appStoreVersions/${targetVersion.id}`, patchPayload);
  console.log("Build and versionString updated cleanly.");

  const locsRes = await asc.request(
    "GET",
    `/v1/appStoreVersions/${targetVersion.id}/appStoreVersionLocalizations?limit=50`,
  );
  for (const loc of locsRes?.data ?? []) {
    const desc = String(loc.attributes?.description ?? "");
    const existingWhatsNew = String(loc.attributes?.whatsNew ?? "").trim();
    const hasEula = /stdeula|\/terms/i.test(desc);
    console.log(
      `Locale ${loc.attributes?.locale} [${loc.id}]: hasEulaInDesc=${hasEula} whatsNewLen=${existingWhatsNew.length}`,
    );
    if (!hasEula) {
      throw new Error(
        `Locale ${loc.attributes?.locale} description is missing a Terms of Use (EULA) URL. Fix before submitting.`,
      );
    }
    const desiredWhatsNew = (whatsNewText || "").replace(/\u2014/g, "-").trim();
    if (desiredWhatsNew && existingWhatsNew !== desiredWhatsNew) {
      await asc.request("PATCH", `/v1/appStoreVersionLocalizations/${loc.id}`, {
        data: {
          type: "appStoreVersionLocalizations",
          id: loc.id,
          attributes: { whatsNew: desiredWhatsNew },
        },
      });
      console.log(`Updated whatsNew for locale ${loc.attributes?.locale} (${desiredWhatsNew.length} chars).`);
    }
    if (uploadScreenshots) {
      console.log(`Uploading iPad 13-inch screenshots for locale ${loc.attributes?.locale}...`);
      await uploadIpadScreenshots(
        asc,
        loc.id,
        path.resolve("appstore-assets/ipad-13"),
      );
    }
  }

  const reviewNotes = [
    "Thank you for reviewing Upword.",
    "",
    "1. Guideline 4 & Universal Responsive Layout:",
    `In build ${marketingVersion} (${buildNumber}), Upword renders as a native full-bleed Liquid Glass layout across iPhone, iPad Air 11-inch, and iPad Pro 13-inch in both Portrait and Landscape orientations. What is updated in ${marketingVersion}: frameless floating frosted-glass top/bottom module controls, unified Liquid Glass accent states, 45 core CEFR A1-C1 grammar modules plus 3 C1 enrichment modules (48 total) with Fase 1 jargon-free prologs and IELTS/TOEFL iBT 2026 exam mapping, 6 specialization tracks interleaved in Study Plan, multi-skill Adaptive CEFR Placement Diagnostic (Grammar, Reading, Listening, Writing), 164 Verb Forms drills, Oxford 3000 SRS flashcards, PEEL Academic Writing studio, IPA Phonetics & Shadowing lab, and unified 4-layer Mistake Bank SRS synced to Supabase/iCloud and Home/Lock Screen WidgetKit.`,
    "",
    "2. Demo & Guest Access:",
    "No login is required to explore the core experience. Tap 'Lanjutkan Mode Tamu' on the welcome screen to enter Guest Mode directly and test Beranda, Latihan, Ujian, Progres (Roadmap, Statistik, Bank Khilaf), and Lab Bahasa. Sign in with Apple, Email, plus permanent self-service in-app Account Deletion are available in Profil.",
    "",
    "3. In-App Purchases & Subscriptions:",
    "Upword Pro Bulanan, Upword Pro Tahunan, and Upword Pro Selamanya use StoreKit 2 via RevenueCat. Restore Purchases, Manage Subscription, Privacy Policy, Terms of Service, and Apple Standard EULA links are visible in the Paywall and Profil.",
  ].join("\n");

  try {
    const detailRes = await asc.request(
      "GET",
      `/v1/appStoreVersions/${targetVersion.id}/appStoreReviewDetail`,
    );
    const detailId = detailRes?.data?.id;
    if (detailId) {
      await asc.request("PATCH", `/v1/appStoreReviewDetails/${detailId}`, {
        data: {
          type: "appStoreReviewDetails",
          id: detailId,
          attributes: { notes: reviewNotes },
        },
      });
      console.log(`Updated appStoreReviewDetails [${detailId}] review notes.`);
    }
  } catch (err) {
    console.log("Warning: failed updating review notes:", err.message);
  }

  if (!submitForReview) {
    console.log("\nASC_SUBMIT_FOR_REVIEW is false. Build and screenshots updated; skipping submission.");
    return;
  }

  console.log("\nSubmitting updated version for App Review...");
  const subsRes = await asc.request(
    "GET",
    `/v1/apps/${appId}/reviewSubmissions?filter[platform]=IOS&include=items&limit=20`,
  );
  const subs = subsRes?.data ?? [];
  const unresolved = subs.find((s) => s.attributes?.state === "UNRESOLVED_ISSUES");
  const readySub = subs.find((s) => s.attributes?.state === "READY_FOR_REVIEW");

  try {
    if (unresolved) {
      console.log(`Found UNRESOLVED_ISSUES reviewSubmission [${unresolved.id}]. Checking rejected items...`);
      const itemsRes = await asc.request(
        "GET",
        `/v1/reviewSubmissions/${unresolved.id}/items?limit=50`,
      );
      for (const item of itemsRes?.data ?? []) {
        console.log(`  ReviewSubmissionItem [${item.id}] state=${item.attributes?.state}`);
        if (item.attributes?.state === "REJECTED") {
          await asc.request("PATCH", `/v1/reviewSubmissionItems/${item.id}`, {
            data: {
              type: "reviewSubmissionItems",
              id: item.id,
              attributes: { resolved: true },
            },
          });
          console.log(`  Marked item [${item.id}] resolved=true.`);
        }
      }
      const submitted = await asc.request("PATCH", `/v1/reviewSubmissions/${unresolved.id}`, {
        data: {
          type: "reviewSubmissions",
          id: unresolved.id,
          attributes: { submitted: true },
        },
      });
      console.log(
        `Submission [${submitted.data.id}] new state=${submitted.data.attributes?.state}`,
      );
    } else if (readySub) {
      console.log(`Found READY_FOR_REVIEW reviewSubmission [${readySub.id}].`);
      const itemsRes = await asc.request("GET", `/v1/reviewSubmissions/${readySub.id}/items?limit=50`);
      const hasVersion = (itemsRes?.data ?? []).some(
        (item) => item.relationships?.appStoreVersion?.data?.id === targetVersion.id,
      );
      if (!hasVersion) {
        await asc.request("POST", "/v1/reviewSubmissionItems", {
          data: {
            type: "reviewSubmissionItems",
            relationships: {
              reviewSubmission: { data: { type: "reviewSubmissions", id: readySub.id } },
              appStoreVersion: { data: { type: "appStoreVersions", id: targetVersion.id } },
            },
          },
        });
      }
      const submitted = await asc.request("PATCH", `/v1/reviewSubmissions/${readySub.id}`, {
        data: {
          type: "reviewSubmissions",
          id: readySub.id,
          attributes: { submitted: true },
        },
      });
      console.log(
        `Submission [${submitted.data.id}] new state=${submitted.data.attributes?.state}`,
      );
    } else {
      console.log("No existing UNRESOLVED_ISSUES or READY_FOR_REVIEW submission found. Creating fresh reviewSubmission...");
      const created = await asc.request("POST", "/v1/reviewSubmissions", {
        data: {
          type: "reviewSubmissions",
          attributes: { platform: "IOS" },
          relationships: { app: { data: { type: "apps", id: appId } } },
        },
      });
      const subId = created.data.id;
      await asc.request("POST", "/v1/reviewSubmissionItems", {
        data: {
          type: "reviewSubmissionItems",
          relationships: {
            reviewSubmission: { data: { type: "reviewSubmissions", id: subId } },
            appStoreVersion: { data: { type: "appStoreVersions", id: targetVersion.id } },
          },
        },
      });
      const submitted = await asc.request("PATCH", `/v1/reviewSubmissions/${subId}`, {
        data: {
          type: "reviewSubmissions",
          id: subId,
          attributes: { submitted: true },
        },
      });
      console.log(
        `Submission [${submitted.data.id}] new state=${submitted.data.attributes?.state}`,
      );
    }
  } catch (err) {
    console.error("WEB_RESUBMIT_REQUIRED: Apple API rejected direct resubmit call.");
    console.error(err.message);
    process.exitCode = 2;
  }
}

async function main() {
  const keyId = env("APPSTORE_API_KEY_ID");
  const issuerId = env("APPSTORE_API_ISSUER_ID");
  const rawKey = env("APPSTORE_API_KEY_BASE64");
  const appId = env("ASC_APP_ID", "6840259212");
  const mode = env("ASC_MODE", "inspect");
  const buildNumber = env("ASC_BUILD_NUMBER", "");
  const marketingVersion = env("ASC_MARKETING_VERSION", "1.0");
  const uploadScreenshots = env("ASC_UPLOAD_IPAD_SCREENSHOTS", "true") === "true";
  const submitForReview = env("ASC_SUBMIT_FOR_REVIEW", "true") === "true";
  const cancelActiveReview = env("ASC_CANCEL_ACTIVE_REVIEW", "false") === "true";
  const whatsNewText = env(
    "ASC_WHATS_NEW",
    "Pembaruan besar Upword 1.0.4:\n- Kurikulum 2026+ baru: 45 modul inti CEFR A1-C1 + 3 pengayaan C1, 2 modul prolog dasar tanpa jargon, pemetaan langsung ke tugas IELTS & TOEFL iBT 2026, serta 6 Track spesialisasi terintegrasi di Study Plan.\n- Tes Penempatan Multi-Skill (Grammar, Reading, Listening, Writing), Bank Khilaf 4 lapis dengan SRS, dan 164 latihan Verb Forms.\n- Tampilan baru lebih minimalis dan modern: tombol melayang frameless di halaman modul serta palet Liquid Glass terpadu yang nyaman di mata.",
  );

  if (!keyId || !issuerId || !rawKey) {
    throw new Error("Missing App Store Connect API credentials in environment");
  }

  const pemKey = decodePrivateKey(rawKey);
  const getToken = createJwtGenerator(keyId, issuerId, pemKey);
  const asc = new AscClient(getToken);

  if (mode === "inspect") {
    await inspectApp(asc, appId, marketingVersion);
  } else if (mode === "update_and_submit") {
    await updateAndSubmit(
      asc,
      appId,
      marketingVersion,
      buildNumber,
      uploadScreenshots,
      submitForReview,
      whatsNewText,
      cancelActiveReview,
    );
  } else {
    throw new Error(`Unsupported ASC_MODE: ${mode}`);
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
