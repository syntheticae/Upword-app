const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const ROOT_APP = path.resolve(__dirname, "..");
const IOS_ASSETS = path.join(
  ROOT_APP,
  "ios",
  "App",
  "App",
  "Assets.xcassets",
);
const PUBLIC_DIR = path.join(ROOT_APP, "public");
const DOWNLOADS_LOGO = "C:\\Users\\afa\\Downloads\\Logo.png";

async function main() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  const localBackupPath = path.join(PUBLIC_DIR, "icon-512.png");
  const sourceInput = fs.existsSync(DOWNLOADS_LOGO)
    ? DOWNLOADS_LOGO
    : fs.existsSync(localBackupPath)
      ? localBackupPath
      : null;

  if (!sourceInput) {
    throw new Error(`Upword source image not found at ${DOWNLOADS_LOGO}`);
  }

  const meta = await sharp(sourceInput).metadata();
  console.log(
    `[Upword Assets] Reading source (${meta.width}x${meta.height}, ${meta.format}) from ${sourceInput}`,
  );

  // 1. In-app compact brand badge (192x192 optimized RGB PNG)
  const logo192Path = path.join(PUBLIC_DIR, "upword-logo.png");
  await sharp(sourceInput)
    .resize(192, 192, { fit: "cover", kernel: sharp.kernel.lanczos3 })
    .removeAlpha()
    .png({ compressionLevel: 9, palette: true, quality: 92 })
    .toFile(logo192Path);

  // 2. Public web / PWA icons (512x512 & 180x180)
  const icon512Path = path.join(PUBLIC_DIR, "icon-512.png");
  await sharp(sourceInput)
    .resize(512, 512, { fit: "cover", kernel: sharp.kernel.lanczos3 })
    .removeAlpha()
    .png({ compressionLevel: 9 })
    .toFile(icon512Path);

  const touch180Path = path.join(PUBLIC_DIR, "apple-touch-icon.png");
  await sharp(sourceInput)
    .resize(180, 180, { fit: "cover", kernel: sharp.kernel.lanczos3 })
    .removeAlpha()
    .png({ compressionLevel: 9 })
    .toFile(touch180Path);

  // 3. iOS AppIcon-512@2x.png (1024x1024 24-bit RGB, strictly zero alpha channel)
  const iosAppIconDir = path.join(IOS_ASSETS, "AppIcon.appiconset");
  if (fs.existsSync(IOS_ASSETS)) {
    fs.mkdirSync(iosAppIconDir, { recursive: true });
    const iosMasterPath = path.join(iosAppIconDir, "AppIcon-512@2x.png");
    await sharp(sourceInput)
      .resize(1024, 1024, { fit: "cover", kernel: sharp.kernel.lanczos3 })
      .removeAlpha()
      .png({ compressionLevel: 9 })
      .toFile(iosMasterPath);

    // 4. iOS Splash Screens (2732x2732 obsidian #09090b)
    const iosSplashDir = path.join(IOS_ASSETS, "Splash.imageset");
    fs.mkdirSync(iosSplashDir, { recursive: true });

    const emblemBuf = await sharp(sourceInput)
      .resize(420, 420, { fit: "cover", kernel: sharp.kernel.lanczos3 })
      .removeAlpha()
      .png()
      .toBuffer();

    const splashBuf = await sharp({
      create: {
        width: 2732,
        height: 2732,
        channels: 3,
        background: { r: 9, g: 9, b: 11 },
      },
    })
      .composite([{ input: emblemBuf, gravity: "centre" }])
      .png({ compressionLevel: 9 })
      .toBuffer();

    fs.writeFileSync(path.join(iosSplashDir, "splash-2732x2732.png"), splashBuf);
    fs.writeFileSync(path.join(iosSplashDir, "splash-2732x2732-1.png"), splashBuf);
    fs.writeFileSync(path.join(iosSplashDir, "splash-2732x2732-2.png"), splashBuf);
  }

  const stat192 = fs.statSync(logo192Path).size;
  const stat512 = fs.statSync(icon512Path).size;
  console.log(
    `[Upword Assets] Generated upword-logo.png (${(stat192 / 1024).toFixed(1)} KB), icon-512.png (${(stat512 / 1024).toFixed(1)} KB), 1024x1024 iOS AppIcon (no-alpha), and 2732x2732 splash screens.`,
  );
}

main().catch((err) => {
  console.error("Failed generating Upword assets:", err);
  process.exit(1);
});
