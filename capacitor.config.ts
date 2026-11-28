import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.syntheticae.upword",
  appName: "Upword",
  webDir: "dist",
  backgroundColor: "#ededf2",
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
      backgroundColor: "#ededf2",
      showSpinner: false,
    },
  },
};

export default config;
