# Upword Apple Identity, Signing & App Store Connect Handoff

Dokumen ini merangkum identitas Apple Developer, konfigurasi App Store Connect, dan daftar GitHub Actions Secrets untuk membuild & merilis `Upword-app` via `.github/workflows/deploy-appstore.yml`.

## 1. Apple Developer Identifiers & Signing Assets
- **Team ID**: `VU4PP3SY5B`
- **Distribution Certificate ID**: `4TV5SB8636` (matching `D:\Project\Apple Dev\distribution.p12` / `distribution.cer`)
- **ASC API Key ID**: `X4SX9VQZ44` (`AuthKey_X4SX9VQZ44.p8`)
- **ASC Issuer ID**: `c32ee50b-c9f8-4532-898e-4c793cac57f6`
- **Main Bundle ID**: `com.syntheticae.upword` (ASC Resource ID: `NNQVJ46ATN`)
- **WidgetKit Bundle ID**: `com.syntheticae.upword.widgets` (ASC Resource ID: `89HAN6T2P6`)
- **App Group ID**: `group.com.syntheticae.upword`
- **URL Scheme**: `upword://` & `com.syntheticae.upword://`

### Satu Langkah Manual di Apple Developer Portal (developer.apple.com)
1. Buat App Group `group.com.syntheticae.upword` di menu **Certificates, Identifiers & Profiles -> Identifiers -> App Groups**.
2. Buka identifier `com.syntheticae.upword`:
   - Pada **App Groups**, centang `group.com.syntheticae.upword`.
   - Pada **Sign In with Apple**, pilih **Enable as a primary App ID**.
3. Buka identifier `com.syntheticae.upword.widgets`:
   - Pada **App Groups**, centang `group.com.syntheticae.upword`.
4. Regenerate profil `Upword AppStore` dan `Upword_Widgets_AppStore` agar entitlement `group.com.syntheticae.upword` tersemat di file `.mobileprovision`, lalu salin base64-nya ke GitHub Secrets.

## 2. GitHub Repository Secrets (`syntheticae/Upword-app`)
Pastikan seluruh secret berikut terisi di **Settings -> Secrets and variables -> Actions**:
- `VITE_REVENUECAT_APPLE_KEY` (Public Apple API key dari RevenueCat untuk entitlement `upword_pro`)
- `APPLE_CERTIFICATE_P12_BASE64` (Base64 dari `D:\Project\Apple Dev\distribution.p12`)
- `APPLE_CERTIFICATE_PASSWORD` (Password `.p12`)
- `APPLE_PROVISION_PROFILE_BASE64` (Base64 dari `D:\Project\Apple Dev\Upword_AppStore_base64.txt` setelah App Group ditautkan)
- `APPLE_WIDGET_PROVISION_PROFILE_BASE64` (Base64 dari `D:\Project\Apple Dev\Upword_Widgets_AppStore_base64.txt` setelah App Group ditautkan)
- `APPSTORE_API_KEY_BASE64` (Base64 dari `D:\Project\Apple Dev\AuthKey_X4SX9VQZ44.p8`)
- `APPSTORE_API_KEY_ID` = `X4SX9VQZ44`
- `APPSTORE_API_ISSUER_ID` = `c32ee50b-c9f8-4532-898e-4c793cac57f6`

Opsional (default sudah tertanam aman di workflow):
- `VITE_SUPABASE_URL` = `https://qzgztpmidwbkvukmsdsf.supabase.co`
- `VITE_SUPABASE_ANON_KEY` (public anon key project `qzgztpmidwbkvukmsdsf`)
- `VITE_PRIVACY_POLICY_URL` = `https://upword-web.upword-web.workers.dev/privacy`
- `VITE_TERMS_URL` = `https://upword-web.upword-web.workers.dev/terms`

## 3. Produk In-App Purchase & RevenueCat
- **RevenueCat Entitlement**: `upword_pro`
- **Product IDs (App Store Connect & RevenueCat)**:
  - `upword_pro_monthly` (Pro Bulanan)
  - `upword_pro_yearly` (Pro Tahunan)
  - `upword_pro_lifetime` (Pro Selamanya Non-Consumable)

## 4. App Review Notes
- Aplikasi mendukung **Mode Tamu** langsung di layar pembuka tanpa paksa login.
- **Sign in with Apple** tersedia sejajar dengan Google & Email OTP.
- **Penghapusan Akun Permanen** (Guideline 5.1.1(v)) tersedia pada tab **Profil -> Hapus Akun Permanen** dengan konfirmasi ketik `hapus` (memanggil RPC `delete_user_account()` di Supabase).
- Dukungan iPhone & iPad full-bleed (universal target).
- Kebijakan Privasi: `https://upword-web.upword-web.workers.dev/privacy`
- Ketentuan Layanan: `https://upword-web.upword-web.workers.dev/terms`
- Pusat Dukungan: `https://upword-web.upword-web.workers.dev/support`
