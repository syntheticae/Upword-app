import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.syntheticae.upword",
  appName: "Upword",
  webDir: "dist",
  backgroundColor: "#f4f4f6",
  ios: {
    contentInset: "never",
    preferredContentMode: "mobile",
  },
  plugins: {
    SocialLogin: {
      providers: {
        google: true,
        apple: true,
        facebook: false,
        twitter: false,
      },
    },
    CapacitorHttp: {
      enabled: false,
    },
    SplashScreen: {
      launchShowDuration: 1200,
      launchAutoHide: true,
      backgroundColor: "#f4f4f6",
      showSpinner: false,
    },
  },
};

export default config;
