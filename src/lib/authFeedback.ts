export function authErrorMessage(error: unknown, fallback = "Autentikasi gagal. Coba lagi."): string {
  const code = (error as { code?: string } | null)?.code;
  switch (code) {
    case "invalid_credentials": return "Email atau kata sandi salah.";
    case "email_not_confirmed": return "Verifikasi email Anda sebelum masuk.";
    case "otp_expired": return "Kode atau tautan sudah kedaluwarsa. Minta yang baru.";
    case "same_password": return "Pilih kata sandi yang berbeda dari kata sandi lama.";
    case "weak_password": return "Kata sandi belum memenuhi persyaratan keamanan.";
    case "user_already_exists": return "Email ini sudah terdaftar. Silakan masuk atau atur ulang kata sandi.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit": return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";
  }

  const raw = error instanceof Error ? error.message.trim() : "";
  const lower = raw.toLowerCase();
  if (lower.includes("batas waktu") || lower.includes("koneksi lambat") || lower.includes("kedaluwarsa")) {
    return raw;
  }
  if (lower.includes("invalid login credentials")) return "Email atau kata sandi salah.";
  if (lower.includes("email not confirmed")) return "Verifikasi email Anda sebelum masuk.";
  if (lower.includes("already registered")) return "Email ini sudah terdaftar. Silakan masuk atau atur ulang kata sandi.";
  if (lower.includes("different from the old password")) return "Pilih kata sandi yang berbeda dari kata sandi lama.";
  if (lower.includes("failed to fetch") || lower.includes("network")) {
    return "Koneksi jaringan bermasalah. Periksa internet Anda lalu coba lagi.";
  }
  return fallback;
}

const APPLE_RELAY_DOMAINS = [
  "@privaterelay.appleid.com",
  "@private.icloud.com",
] as const;

export function isAppleRelayEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  return APPLE_RELAY_DOMAINS.some(
    (domain) => normalized.length > domain.length && normalized.endsWith(domain),
  );
}
