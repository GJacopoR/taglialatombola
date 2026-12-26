import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/taglialatombola/",
  plugins: [
    react(),
    // the manifest is already in the public dir, here we only need the service worker to play offline
    VitePWA({
      manifest: false,
      registerType: "autoUpdate",
      workbox: {
        globPatterns: ["**/*.{js,css,html,json,png,svg,woff2}"],
        globIgnores: ["404.html", "assets/screenshots/**"],
      },
    }),
  ],
  resolve: {
    alias: {
      src: "/src",
    },
  },
});
