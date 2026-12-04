/// <reference types="vitest" />
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  plugins: [react(), tailwindcss()],
  test: {
    globals: true,
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, "/");
          if (
            normalized.includes("/node_modules/react/") ||
            normalized.includes("/node_modules/react-dom/") ||
            normalized.includes("/node_modules/scheduler/")
          ) {
            return "vendor-react";
          }
          if (normalized.includes("/node_modules/lucide-react/")) {
            return "vendor-icons";
          }
          if (normalized.includes("/node_modules/@supabase/")) {
            return "vendor-supabase";
          }
          if (
            normalized.includes("/node_modules/@capacitor/") ||
            normalized.includes("/node_modules/@capacitor-community/") ||
            normalized.includes("/node_modules/@capgo/") ||
            normalized.includes("/node_modules/@revenuecat/") ||
            normalized.includes("/node_modules/tslib/")
          ) {
            return "vendor-native";
          }
          if (normalized.includes("oxford-3000-complete.json")) {
            return "data-oxford-complete";
          }
          if (normalized.includes("ielts-vocab-complete.json")) {
            return "data-ielts-vocab";
          }
          if (normalized.includes("upword-curriculum.ts")) {
            return "data-curriculum";
          }
        },
      },
    },
  },
  server: {
    host: true,
    port: 5175,
  },
});
