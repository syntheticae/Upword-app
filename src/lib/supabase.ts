import { createClient, type Session, type User } from "@supabase/supabase-js";
import { App as CapacitorApp } from "@capacitor/app";
import { Capacitor, registerPlugin } from "@capacitor/core";
import { SocialLogin } from "@capgo/capacitor-social-login";

const DEFAULT_SUPABASE_URL = "https://qzgztpmidwbkvukmsdsf.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF6Z3p0cG1pZHdia3Z1a21zZHNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4MjcyOTgsImV4cCI6MjExMTQwMzI5OH0.0klhkgf8lMaCzdRDwc7PF8VvZ106W3DTKKggx49Gs_w";

export const UPWORD_BUNDLE_ID = "com.syntheticae.upword";
export const UPWORD_WEB_URL = "https://upword-web.upword-web.workers.dev";

const envPrivacy = (import.meta.env.VITE_PRIVACY_POLICY_URL as string | undefined)?.trim();
export const UPWORD_PRIVACY_URL = envPrivacy?.startsWith("https://")
  ? envPrivacy
  : `${UPWORD_WEB_URL}/privacy`;

const envTerms = (import.meta.env.VITE_TERMS_URL as string | undefined)?.trim();
export const UPWORD_TERMS_URL = envTerms?.startsWith("https://")
  ? envTerms
  : `${UPWORD_WEB_URL}/terms`;

export const UPWORD_SUPPORT_URL = `${UPWORD_WEB_URL}/support`;
export const UPWORD_APPLE_EULA_URL =
  "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

export const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ||
  DEFAULT_SUPABASE_URL;
const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
  DEFAULT_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabaseAnonKey && !supabaseUrl.includes("placeholder"),
);

const authStorageKey = `sb-${new URL(supabaseUrl).hostname.split(".")[0]}-auth-token`;
export const PASSWORD_RECOVERY_KEY = "upword_password_recovery";
export const PASSWORD_RECOVERY_PENDING = "pending";

const nativeAuth = registerPlugin<{
  hasUrlScheme(options: { scheme: string }): Promise<{ registered: boolean }>;
  openOAuth(options: { url: string }): Promise<void>;
  closeOAuth(): Promise<void>;
}>("UpwordAuth");

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storageKey: authStorageKey,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
    flowType: "pkce",
  },
});

export function readOfflineAuthUser(owner?: string): User | null {
  if (!owner || typeof navigator === "undefined" || navigator.onLine !== false) return null;
  try {
    const session = JSON.parse(localStorage.getItem(authStorageKey) ?? "null") as Session | null;
    return session?.refresh_token && session.user?.id === owner ? session.user : null;
  } catch {
    return null;
  }
}

export function withTimeout<T>(
  promise: Promise<T> | PromiseLike<T>,
  ms = 12000,
  timeoutMessage = "Permintaan jaringan melebihi batas waktu. Periksa koneksi internet Anda.",
): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(timeoutMessage)), ms);
  });

  return Promise.race([
    Promise.resolve(promise).finally(() => clearTimeout(timer)),
    timeoutPromise,
  ]);
}

export async function withRetryTimeout<T>(
  operation: () => Promise<T>,
  ms = 12000,
  maxRetries = 1,
  timeoutMessage = "Permintaan jaringan melebihi batas waktu.",
): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      return await withTimeout(operation(), ms, timeoutMessage);
    } catch (err: unknown) {
      attempt += 1;
      const msg = err instanceof Error ? err.message.toLowerCase() : "";
      const isRetryable =
        msg.includes("batas waktu") ||
        msg.includes("timed out") ||
        msg.includes("network") ||
        msg.includes("failed to fetch") ||
        msg.includes("abort");

      if (attempt <= maxRetries && isRetryable) {
        await new Promise((r) => setTimeout(r, 300));
        continue;
      }
      throw err;
    }
  }
}

export function getAuthRedirectUrl(): string {
  if (typeof window === "undefined") return `${UPWORD_BUNDLE_ID}://auth/callback`;
  if (Capacitor.isNativePlatform()) {
    return `${UPWORD_BUNDLE_ID}://auth/callback`;
  }
  return window.location.origin.replace(/\/+$/, "");
}

export function isNativeAuthCallback(raw: string): boolean {
  try {
    const url = new URL(raw);
    return (url.protocol === `${UPWORD_BUNDLE_ID}:` || url.protocol === "upword:") &&
      url.host === "auth" && url.pathname === "/callback" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export async function consumeAuthCallback(url: URL): Promise<{ user: User; recovery: boolean }> {
  const query = url.searchParams;
  const hash = new URLSearchParams(url.hash.slice(1));
  const type = query.get("type") ?? hash.get("type");
  const recovery = type === "recovery";
  if (query.has("error") || query.has("error_code") || hash.has("error") || hash.has("error_code")) {
    throw new Error("Tautan autentikasi gagal atau sudah kedaluwarsa.");
  }

  const code = query.get("code");
  const flowId = query.get("sb_flow_id");
  const tokenHash = query.get("token_hash");
  const accessToken = hash.get("access_token");
  const refreshToken = hash.get("refresh_token");
  const result = code
    ? await supabase.auth.exchangeCodeForSession(code, flowId ? { flowId } : undefined)
    : tokenHash && (type === "recovery" || type === "signup" || type === "email")
      ? await supabase.auth.verifyOtp({ token_hash: tokenHash, type })
      : accessToken && refreshToken
        ? await supabase.auth.setSession({ access_token: accessToken, refresh_token: refreshToken })
        : null;
  if (!result?.data.user || result.error) throw new Error("Tautan autentikasi tidak valid atau sudah kedaluwarsa.");
  return { user: result.data.user, recovery: recovery || ("redirectType" in result.data && result.data.redirectType === "recovery") };
}

export async function initNativeAuthDeepLinkListener(onUrl: (url: URL) => void) {
  if (!Capacitor.isNativePlatform()) {
    const url = new URL(window.location.href);
    const hash = new URLSearchParams(url.hash.slice(1));
    if (["code", "token_hash", "error", "error_code"].some((key) => url.searchParams.has(key)) ||
        ["access_token", "error", "error_code"].some((key) => hash.has(key))) {
      window.history.replaceState(window.history.state, "", url.pathname);
      onUrl(url);
    }
    return;
  }

  let lastUrl: string | undefined;
  const handleUrl = (url: string) => {
    if (lastUrl === url || !isNativeAuthCallback(url)) return;
    lastUrl = url;
    if (Capacitor.getPlatform() === "ios") void nativeAuth.closeOAuth().catch(() => undefined);
    onUrl(new URL(url));
  };
  const listener = await CapacitorApp.addListener("appUrlOpen", ({ url }) => handleUrl(url));
  try {
    const launch = await CapacitorApp.getLaunchUrl();
    if (launch?.url) handleUrl(launch.url);
  } catch {
    // The foreground listener remains available.
  }
  return listener;
}

export async function createLoginNonce(): Promise<{ nonce: string; digest: string }> {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  const toHex = (arr: Uint8Array) =>
    Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
  const nonce = toHex(bytes);
  const hashBuffer = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(nonce),
  );
  return { nonce, digest: toHex(new Uint8Array(hashBuffer)) };
}

export async function getSafeSession() {
  try {
    const { data, error } = await withTimeout(supabase.auth.getSession(), 8000);
    if (error) return { session: null, user: null };
    return { session: data.session, user: data.session?.user ?? null };
  } catch {
    return { session: null, user: null };
  }
}

export async function signInWithEmailPassword(email: string, password: string) {
  const { data, error } = await withRetryTimeout(
    () =>
      supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      }),
    14000,
    1,
    "Masuk gagal karena koneksi lambat. Coba lagi.",
  );
  if (error) throw error;
  return data;
}

export async function signUpWithEmailPassword(
  email: string,
  password: string,
  fullName: string,
) {
  const { data, error } = await withRetryTimeout(
    () =>
      supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          emailRedirectTo: getAuthRedirectUrl(),
          data: {
            name: fullName.trim() || "Learner",
          },
        },
      }),
    14000,
    1,
    "Pendaftaran melebihi batas waktu. Coba lagi.",
  );
  if (error) throw error;
  return data;
}

export async function verifyEmailSignupOtp(email: string, token: string) {
  const { data, error } = await withTimeout(
    supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: token.replace(/\s+/g, ""),
      type: "signup",
    }),
    15000,
  );
  if (error) throw error;
  return data;
}

export async function resendEmailSignupOtp(email: string) {
  const { data, error } = await withTimeout(
    supabase.auth.resend({
      type: "signup",
      email: email.trim().toLowerCase(),
      options: {
        emailRedirectTo: getAuthRedirectUrl(),
      },
    }),
    15000,
  );
  if (error) throw error;
  return data;
}

export async function sendPasswordReset(email: string) {
  const resetClient = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { storageKey: `${authStorageKey}-reset`, persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { data, error } = await withTimeout(
    resetClient.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: getAuthRedirectUrl(),
    }),
    15000,
  );
  if (error) throw error;
  return data;
}

export async function verifyPasswordRecoveryOtp(email: string, token: string) {
  localStorage.setItem(PASSWORD_RECOVERY_KEY, PASSWORD_RECOVERY_PENDING);
  try {
    const { data, error } = await withTimeout(
      supabase.auth.verifyOtp({
        email: email.trim().toLowerCase(),
        token: token.replace(/\s+/g, ""),
        type: "recovery",
      }),
      15000,
    );
    if (error || !data.user || !data.session) {
      throw error ?? new Error("Kode OTP pemulihan tidak valid atau sudah kedaluwarsa.");
    }
    localStorage.setItem(PASSWORD_RECOVERY_KEY, data.user.id);
    return data;
  } catch (err) {
    if (localStorage.getItem(PASSWORD_RECOVERY_KEY) === PASSWORD_RECOVERY_PENDING) {
      localStorage.removeItem(PASSWORD_RECOVERY_KEY);
    }
    throw err;
  }
}

export async function resendPasswordRecoveryOtp(email: string) {
  return sendPasswordReset(email);
}

async function signInWithBrowser(provider: "apple" | "google") {
  const native = Capacitor.getPlatform() === "ios";
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: { redirectTo: getAuthRedirectUrl(), skipBrowserRedirect: native },
  });
  if (error) throw error;
  if (native) {
    if (!data.url) throw new Error("Tautan masuk tidak tersedia.");
    await nativeAuth.openOAuth({ url: data.url });
  }
  return null;
}

let appleSignIn: ReturnType<typeof signInWithApple> | undefined;
let appleGrantRegistration: Promise<void> | undefined;

export async function waitForAppleProfile() {
  return appleSignIn?.catch(() => null);
}

export async function signInWithAppleNative() {
  if (Capacitor.getPlatform() !== "ios") return signInWithBrowser("apple");
  const attempt = signInWithApple();
  appleSignIn = attempt;
  try {
    return await attempt;
  } finally {
    if (appleSignIn === attempt) appleSignIn = undefined;
  }
}

async function signInWithApple() {
  if (Capacitor.isNativePlatform() && Capacitor.getPlatform() === "ios") {
    try {
      const { nonce, digest } = await createLoginNonce();
      await SocialLogin.initialize({ apple: { redirectUrl: "", useProperTokenExchange: true } });
      const { result } = await SocialLogin.login({
        provider: "apple",
        options: { scopes: ["email", "name"], nonce: digest },
      });

      const identityToken = result.idToken;
      if (!identityToken) {
        throw new Error("Token identitas Apple tidak ditemukan.");
      }

      const { data, error } = await withRetryTimeout(
        () =>
          supabase.auth.signInWithIdToken({
            provider: "apple",
            token: identityToken,
            nonce,
          }),
        15000,
        1,
      );
      if (error) throw error;

      if (result.authorizationCode) {
        appleGrantRegistration = rememberAppleGrant({ authorizationCode: result.authorizationCode });
      }

      const appleFullName = [result.profile.givenName, result.profile.familyName]
        .filter(Boolean)
        .join(" ")
        .trim();
      if (appleFullName && data.user?.id && !data.user.user_metadata?.name && !data.user.user_metadata?.full_name) {
        const appleProfile = {
          id: data.user.id,
          name: appleFullName,
          email: data.user.email ?? result.profile.email ?? null,
          updated_at: new Date().toISOString(),
        };
        try {
          await withTimeout(Promise.allSettled([
            supabase.auth.updateUser({ data: { name: appleFullName, full_name: appleFullName } }),
            (async () => {
              const { error } = await supabase.from("profiles").upsert(appleProfile, { ignoreDuplicates: true });
              if (!error) {
                await supabase.from("profiles")
                  .update({ name: appleFullName, updated_at: appleProfile.updated_at })
                  .eq("id", appleProfile.id).in("name", ["Learner", "Pembelajar Upword"]);
              }
            })(),
          ]), 8000);
        } catch {
          // The authenticated session remains usable if profile persistence times out.
        }
        data.user.user_metadata = { ...data.user.user_metadata, name: appleFullName, full_name: appleFullName };
      }
      return data;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message.toLowerCase() : "";
      const code = (err as { code?: string | number })?.code;
      if (
        msg.includes("cancel") ||
        msg.includes("1001") ||
        code === 1001 ||
        code === "1001" || code === "USER_CANCELLED"
      ) {
        return null;
      }
      throw err;
    }
  }

  return null;
}

export async function signInWithGoogleNative() {
  if (Capacitor.getPlatform() === "ios") {
    const iosClientId = (import.meta.env.VITE_GOOGLE_IOS_CLIENT_ID as string | undefined)?.trim();
    const serverClientId = (import.meta.env.VITE_GOOGLE_SERVER_CLIENT_ID as string | undefined)?.trim();

    const clientIdPrefix = iosClientId?.match(/^([\w-]+)\.apps\.googleusercontent\.com$/)?.[1];
    const registered = clientIdPrefix && (await nativeAuth.hasUrlScheme({
      scheme: `com.googleusercontent.apps.${clientIdPrefix}`,
    }).catch(() => ({ registered: false }))).registered;
    if (registered && iosClientId && serverClientId) {
      try {
        await SocialLogin.initialize({
          google: {
            iOSClientId: iosClientId,
            iOSServerClientId: serverClientId,
            webClientId: serverClientId,
          },
        });
        const { nonce, digest } = await createLoginNonce();
        const res = await SocialLogin.login({
          provider: "google",
          options: { scopes: ["email", "profile"], nonce: digest },
        });
        const idToken =
          res.result && "idToken" in res.result
            ? (res.result.idToken as string | null)
            : null;
        if (idToken) {
          const { data, error } = await withRetryTimeout(
            () =>
              supabase.auth.signInWithIdToken({
                provider: "google",
                token: idToken,
                nonce,
              }),
            15000,
            1,
          );
          if (error) throw error;
          return data;
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message.toLowerCase() : "";
        if (msg.includes("cancel") || (err as { code?: string })?.code === "USER_CANCELLED") return null;
        throw err;
      }
    }
  }

  return signInWithBrowser("google");
}

export async function signOutSupabase() {
  try {
    await withTimeout(supabase.auth.signOut({ scope: "local" }), 5000);
  } catch {
    // ignore signout timeout
  }
}

async function rememberAppleGrant(credentials: { authorizationCode: string }) {
  try {
    const { error } = await supabase.functions.invoke("account-deletion", {
      body: { action: "register_apple", ...credentials },
    });
    if (error) console.warn("Apple grant registration failed.");
  } catch {
    console.warn("Apple grant registration failed.");
  }
}

export async function deleteRemoteAccount(): Promise<{ appleGrantMissing?: boolean }> {
  await appleGrantRegistration;
  const { data, error } = await withTimeout(
    supabase.functions.invoke<{ deleted: boolean; appleGrantMissing?: boolean }>("account-deletion", {
      body: { action: "delete_account" },
    }),
    30000,
    "Penghapusan akun melebihi batas waktu. Coba lagi.",
  );
  if (error || !data?.deleted) throw new Error("Akun belum berhasil dihapus. Coba lagi.");
  await signOutSupabase();
  return data;
}
