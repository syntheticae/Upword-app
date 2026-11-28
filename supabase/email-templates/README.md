# Panduan Konfigurasi Auth & Template Email Supabase - Upword (`qzgztpmidwbkvukmsdsf`)

## 1. Skema Database & RPC (`delete_user_account`)
Skema produksi di [`20261128000000_upword_schema_and_account_deletion.sql`](../migrations/20261128000000_upword_schema_and_account_deletion.sql) telah diterapkan pada project `qzgztpmidwbkvukmsdsf` (`profiles`, `user_attempts`, `user_study_vault`, bucket `avatars`, dan RPC `delete_user_account()`).

## 2. Template Email Supabase
Buka **[Supabase Auth Email Templates](https://supabase.com/dashboard/project/qzgztpmidwbkvukmsdsf/auth/templates)** untuk memasang atau memperbarui 4 template HTML berikut:
- **Confirm signup**: `Konfirmasi Akun Upword Anda` -> `confirm-signup.html`
- **Reset password**: `Atur Ulang Kata Sandi Upword` -> `reset-password.html`
- **Magic Link**: `Kode Masuk Sekali Pakai Upword` -> `magic-link.html`
- **Change Email Address**: `Konfirmasi Perubahan Email Upword` -> `change-email.html`

## 3. URL Configuration & Redirect URLs
Buka **[Supabase URL Configuration](https://supabase.com/dashboard/project/qzgztpmidwbkvukmsdsf/auth/url-configuration)**:
- **Site URL**: `https://upword-web.pages.dev`
- **Redirect URLs**:
  - `https://upword-web.pages.dev/**`
  - `com.syntheticae.upword://*`
  - `upword://*`
  - `http://localhost:5175/**`

## 4. Providers: Apple & Google untuk iOS
- **Apple**: Aktifkan Apple provider, masukkan `com.syntheticae.upword` pada Client IDs.
- **Google**: Aktifkan Google provider, masukkan Web Client ID + Secret + iOS Client ID (`com.syntheticae.upword`) agar `signInWithIdToken` menerima token native dari `@capgo/capacitor-social-login`.
