import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  root: "src",
  publicDir: "../public",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    // The preview Worker only serves root-level JS, CSS, PNG, PDF and HTML.
    assetsDir: "",
    assetsInlineLimit: (file) => file.endsWith(".woff2") || undefined,
    rollupOptions: {
      output: {
        assetFileNames: ({ names }) =>
          names.some((name) => name.endsWith(".mjs"))
            ? "[name]-[hash].js"
            : "[name]-[hash][extname]",
      },
    },
  },
  plugins: [react(), tailwindcss()],
});
