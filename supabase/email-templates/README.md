# Konfigurasi autentikasi Upword

## Apple Developer dan Supabase Apple

1. Pada Team `VU4PP3SY5B`, aktifkan **Sign in with Apple** pada App ID `com.syntheticae.upword` dan jadikan Primary App ID. Kaitkan Services ID web, misalnya `com.syntheticae.upword.web`, ke App ID tersebut. Daftarkan domain `qzgztpmidwbkvukmsdsf.supabase.co` dan Return URL `https://qzgztpmidwbkvukmsdsf.supabase.co/auth/v1/callback`. Buat key Sign in with Apple `.p8` yang terhubung ke Primary App ID dan simpan Key ID. [Apple Developer Identifiers](https://developer.apple.com/account/resources/identifiers/list)
2. Aktifkan provider Apple di Supabase. Isi **Client IDs** dengan Services ID web di urutan pertama dan `com.syntheticae.upword` setelahnya. Isi Secret Key dengan JWT client secret ES256 untuk Services ID web. Rotasi sebelum kedaluwarsa. [Panduan Supabase Apple](https://supabase.com/docs/guides/auth/social-sign-in/auth-apple)
3. Pasang `APPLE_SIGN_IN_PRIVATE_KEY`, `APPLE_SIGN_IN_KEY_ID`, `APPLE_SIGN_IN_TEAM_ID`, dan `APPLE_SIGN_IN_WEB_CLIENT_ID` di **Supabase Edge Function Secrets**. Masukkan isi PEM lengkap untuk private key Sign in with Apple. Key App Store Connect untuk pengunggahan build memiliki pengaturan tersendiri. [Supabase Edge Function Secrets](https://supabase.com/dashboard/project/qzgztpmidwbkvukmsdsf/functions/secrets)
4. Regenerasi profil distribusi App Store untuk app utama setelah capability aktif, lalu ganti `APPLE_PROVISION_PROFILE_BASE64` di repo iOS. CI memeriksa App Group pada profil app dan widget serta `com.apple.developer.applesignin` bernilai `Default` pada profil app.

## Google Cloud dan GitHub Actions

1. Buat OAuth Client tipe iOS untuk bundle `com.syntheticae.upword` dan OAuth Client tipe Web application. Pada client Web, isi **Authorized redirect URI** dengan `https://qzgztpmidwbkvukmsdsf.supabase.co/auth/v1/callback`. Siapkan consent screen dan pengguna uji jika aplikasi masih berstatus Testing. [Google Auth Platform Upword](https://console.cloud.google.com/auth/clients?project=upword-app-516206)
2. Aktifkan provider Google di Supabase. Isi Web Client ID di urutan pertama, iOS Client ID di urutan berikutnya, dan Web Client Secret. Pertahankan pemeriksaan nonce. [Panduan Supabase Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)
3. Tambahkan `VITE_GOOGLE_IOS_CLIENT_ID` dan `VITE_GOOGLE_SERVER_CLIENT_ID` ke GitHub Actions Secrets. Yang kedua adalah Web Client ID. CI menurunkan `REVERSED_CLIENT_ID` dari iOS Client ID dan memeriksa plist di hasil archive. Untuk archive lokal, set build setting target App `REVERSED_CLIENT_ID` ke iOS URL scheme Google dan gunakan kedua Vite env saat membangun bundle. [Konfigurasi Google Sign-In iOS](https://developers.google.com/identity/sign-in/ios/start-integrating)
4. Pertahankan `APPLE_CERTIFICATE_P12_BASE64`, `APPLE_CERTIFICATE_PASSWORD`, `APPLE_WIDGET_PROVISION_PROFILE_BASE64`, `APPSTORE_API_ISSUER_ID`, `APPSTORE_API_KEY_ID`, `APPSTORE_API_KEY_BASE64`, dan `VITE_REVENUECAT_APPLE_KEY` di repo iOS.

## URL dan template Supabase Auth

Atur **Site URL** ke `https://upword-web.upword-web.workers.dev` dan tambahkan callback berikut. Pertahankan redirect lama selama klien lama masih digunakan. [Supabase URL Configuration](https://supabase.com/dashboard/project/qzgztpmidwbkvukmsdsf/auth/url-configuration)

- `https://upword-web.upword-web.workers.dev/login`
- `https://upword-web.upword-web.workers.dev/login/apple`
- `com.syntheticae.upword://auth/callback`
- `upword://auth/callback` untuk tautan lama
- `http://localhost:5175/login` dan `http://localhost:5175/login/apple` jika memakai dev server pada port 5175. Sesuaikan dengan port aktual.

Aktifkan **Confirm email** dan gunakan **Confirm sign up** dari [confirm-signup.html](confirm-signup.html), yang mengirim kode enam digit melalui `{{ .Token }}` dan tautan konfirmasi. Gunakan [reset-password.html](reset-password.html) untuk **Reset password**. Template [magic-link.html](magic-link.html) dan [change-email.html](change-email.html) tersedia untuk pengaturan yang sudah digunakan. [Supabase Email Templates](https://supabase.com/dashboard/project/qzgztpmidwbkvukmsdsf/auth/templates)

Verifikasi SMTP bisa mengirim ke pengguna eksternal. Untuk Hide My Email, daftarkan alamat atau domain pengirim dan verifikasi SPF/DKIM sesuai panduan Apple. [Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp) · [Apple Private Email Relay](https://developer.apple.com/help/account/capabilities/configure-private-email-relay-service/)

## Vault dan penghapusan akun

Periksa skema produksi serta riwayat migrasi sebelum menerapkan [migrasi autentikasi](../migrations/20261129071019_auth_account_deletion_and_vault_handoff.sql), yang mengandalkan dua migrasi sebelumnya. Deploy [Edge Function account-deletion](../functions/account-deletion/index.ts) dengan `supabase functions deploy account-deletion --project-ref qzgztpmidwbkvukmsdsf --no-verify-jwt`. Fungsi memvalidasi bearer token langsung ke Supabase Auth sebelum mengakses layanan admin.

Koordinasikan migrasi dan fungsi dengan rilis kedua klien. Klien lama yang masih memanggil RPC langsung perlu versi baru untuk menghapus akun dengan avatar atau grant Apple tersimpan. Fungsi baru mencabut grant Apple yang tersimpan, menghapus avatar melalui Storage API, lalu memanggil RPC `delete_user_account()` sebagai pengguna. Untuk akun Apple lama tanpa grant tersimpan, akun tetap dapat dihapus dan UI memberi petunjuk pencabutan akses melalui akun Apple. [Apple TN3194](https://developer.apple.com/documentation/technotes/tn3194-handling-account-deletions-and-revoking-tokens-for-sign-in-with-apple)

## Pengujian setelah konfigurasi

- Archive dengan Xcode 27 dan pasang build TestFlight baru di iPhone. Uji login Apple pertama dengan Share My Email dan Hide My Email, login kedua, serta Google native dan fallback browser.
- Uji signup OTP dan kirim ulang, konfirmasi email, recovery saat iOS tertutup maupun terbuka, recovery web, dan tautan kedaluwarsa. Pastikan dashboard tampil setelah kata sandi baru berhasil disimpan.
- Uji upgrade Guest melalui Email, Apple/Google atau QR. Periksa mastery, kosakata, SRS, dan kesalahan pada perangkat kedua. Uji perpindahan akun, logout, serta pembukaan widget.
- Dengan akun uji Apple, unggah avatar lalu hapus akun dari Profil. Ulangi dari web dengan akun uji terpisah. Verifikasi pencabutan akses Apple, penghapusan objek Storage, serta hilangnya akun, profil, dan vault. [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
