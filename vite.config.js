import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
  },
  build: {
    rollupOptions: {
      output: {
        // React is the only vendor code left and it changes far less often
        // than the app, so it gets its own long-lived cache entry.
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
        },
      },
    },
  },
});
