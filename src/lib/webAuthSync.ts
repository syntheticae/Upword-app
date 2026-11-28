import { UPWORD_STORAGE_KEYS } from "./sessionCleanup";
import { supabase } from "./supabase";

export interface UpwordWebQrPayload {
  app: "upword";
  version: "1.0";
  action: "login";
  sessionId: string;
  channel: string;
  origin: string;
  encKey: string;
  createdAt: number;
}

export interface LinkedWebSessionRecord {
  sessionId: string;
  origin: string;
  browserLabel: string;
  linkedAt: string;
}

export const QR_SESSION_TTL_SECONDS = 120;

export function buildQrChannelName(sessionId: string): string {
  return `upword-qr-${sessionId}`;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array {
  const padded =
    value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (value.length % 4)) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export async function encryptSessionTokensForQr(
  tokens: { access_token: string; refresh_token: string },
  encKey: string,
): Promise<{ ciphertext: string; iv: string }> {
  const keyBytes = fromBase64Url(encKey);
  if (keyBytes.length !== 32) {
    throw new Error("Kunci enkripsi sesi QR tidak valid.");
  }
  const iv = new Uint8Array(12);
  crypto.getRandomValues(iv);
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    keyBytes.buffer as ArrayBuffer,
    { name: "AES-GCM" },
    false,
    ["encrypt"],
  );
  const plaintext = new TextEncoder().encode(JSON.stringify(tokens));
  const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cryptoKey, plaintext);
  return {
    ciphertext: toBase64Url(new Uint8Array(encrypted)),
    iv: toBase64Url(iv),
  };
}

export function parseWebDashboardQr(raw: string): UpwordWebQrPayload | null {
  try {
    const parsed = JSON.parse(raw.trim()) as Partial<UpwordWebQrPayload>;
    if (
      parsed.app !== "upword" ||
      parsed.version !== "1.0" ||
      parsed.action !== "login" ||
      typeof parsed.sessionId !== "string" ||
      !parsed.sessionId ||
      typeof parsed.channel !== "string" ||
      !parsed.channel.startsWith("upword-qr-") ||
      typeof parsed.origin !== "string" ||
      typeof parsed.encKey !== "string" ||
      !parsed.encKey ||
      typeof parsed.createdAt !== "number"
    ) {
      return null;
    }
    return parsed as UpwordWebQrPayload;
  } catch {
    return null;
  }
}

export function isWebDashboardQrExpired(payload: UpwordWebQrPayload, now = Date.now()): boolean {
  return now - payload.createdAt > QR_SESSION_TTL_SECONDS * 1000;
}

export function loadLinkedWebSessions(): LinkedWebSessionRecord[] {
  if (typeof window === "undefined" || !window.localStorage) return [];
  try {
    const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.linkedWebSessions);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as LinkedWebSessionRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveLinkedWebSession(record: LinkedWebSessionRecord): LinkedWebSessionRecord[] {
  const existing = loadLinkedWebSessions().filter((s) => s.sessionId !== record.sessionId);
  const next = [record, ...existing].slice(0, 6);
  try {
    localStorage.setItem(UPWORD_STORAGE_KEYS.linkedWebSessions, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function removeLinkedWebSession(sessionId: string): LinkedWebSessionRecord[] {
  const next = loadLinkedWebSessions().filter((s) => s.sessionId !== sessionId);
  try {
    localStorage.setItem(UPWORD_STORAGE_KEYS.linkedWebSessions, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export async function authorizeWebDashboardSession(
  payload: UpwordWebQrPayload,
  meta: { senderName: string; tier: string; englishGoal: string },
): Promise<LinkedWebSessionRecord> {
  if (isWebDashboardQrExpired(payload)) {
    throw new Error("Kode QR sudah kedaluwarsa. Muat ulang QR di browser Anda.");
  }

  const { data: sessionData, error: sessionErr } = await supabase.auth.getSession();
  const session = sessionData.session;
  if (sessionErr || !session?.access_token || !session?.refresh_token) {
    throw new Error("Silakan masuk ke akun Upword terlebih dahulu sebelum menautkan browser.");
  }

  const encrypted = await encryptSessionTokensForQr(
    {
      access_token: session.access_token,
      refresh_token: session.refresh_token,
    },
    payload.encKey,
  );

  const channel = supabase.channel(payload.channel, {
    config: { broadcast: { self: false, ack: true } },
  });

  await new Promise<void>((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      void supabase.removeChannel(channel);
      reject(new Error("Koneksi ke browser melebihi batas waktu. Coba pindai ulang."));
    }, 10000);

    channel.subscribe((status) => {
      if (status === "SUBSCRIBED") {
        window.clearTimeout(timeout);
        resolve();
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        window.clearTimeout(timeout);
        reject(new Error("Saluran sinkronisasi QR gagal terhubung."));
      }
    });
  });

  try {
    const sendRes = await channel.send({
      type: "broadcast",
      event: "qr_auth",
      payload: {
        sessionId: payload.sessionId,
        ciphertext: encrypted.ciphertext,
        iv: encrypted.iv,
        senderName: meta.senderName,
        tier: meta.tier,
        englishGoal: meta.englishGoal,
        sentAt: Date.now(),
      },
    });
    if (sendRes !== "ok") {
      throw new Error("Gagal mengirim sesi ke browser. Pastikan kode QR masih aktif.");
    }
  } finally {
    await supabase.removeChannel(channel);
  }

  const record: LinkedWebSessionRecord = {
    sessionId: payload.sessionId,
    origin: payload.origin,
    browserLabel: "Upword Web Workstation",
    linkedAt: new Date().toISOString(),
  };
  saveLinkedWebSession(record);
  return record;
}
