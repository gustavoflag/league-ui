import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Library mode: one ESM entry plus one stylesheet (dist/style.css). Library mode inlines every
// imported asset (icons, fonts) as a data URI, so consumers need no copies in their public/.
export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      // Hashed but readable in devtools: `_button_1x2y3`.
      generateScopedName: "lu-[local]-[hash:base64:5]",
    },
  },
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: "index",
      cssFileName: "style",
    },
    rolldownOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/],
    },
    cssCodeSplit: false,
    sourcemap: true,
    emptyOutDir: true,
  },
});
