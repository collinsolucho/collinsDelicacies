import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    reactRouter(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      // injectRegister: "inline", // <--- ADD THIS LINE TO FORCE REGISTRATION
      includeAssets: [
        "favicon.ico",
        "cell-svgrepo-com.svg",
        "gene-sequence-svgrepo-com.svg",
        "genetic-data-svgrepo-com(1).svg",
      ],
      manifest: {
        name: "Collins Delicacies",
        short_name: "Collins",
        description: "Fine Dining. Crafted with passion. Served with love.",
        theme_color: "#0c0a09",
        background_color: "#faf9f6",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        icons: [
          {
            src: "/cell-svgrepo-com.svg",
            sizes: "192x192",
            type: "image/svg+xml",
            purpose: "any",
          },
          {
            src: "/genetic-data-svgrepo-com(1).svg",
            sizes: "512x512",
            type: "image/svg+xml",
            purpose: "any",
          },
          {
            src: "/gene-sequence-svgrepo-com.svg",
            sizes: "512x512",
            type: "image/svg+xml",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        globDirectory: "build/client",
        globPatterns: ["**/*.{js,css,html,png,svg,jpg,woff2}"],
      },
    }),
  ],
});
