import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/taglialatombola/",
  // phones and televisions are not always up to date
  build: {
    target: ["es2019", "chrome79", "safari14"],
  },
  plugins: [
    react(),
    // the manifest is already in the public dir, here we only need the service worker to play offline
    VitePWA({
      manifest: false,
      registerType: "autoUpdate",
      workbox: {
        globPatterns: ["**/*.{js,css,html,json,png,svg,webp,woff2}"],
        // the largest backgrounds are kept only by the screens that need them
        globIgnores: ["404.html", "assets/landscape-{2560,3840}*", "assets/screenshots/**"],
        runtimeCaching: [{ handler: "CacheFirst", urlPattern: /\/assets\/landscape-.*\.webp$/ }],
      },
    }),
  ],
  resolve: {
    alias: {
      src: "/src",
    },
  },
});
