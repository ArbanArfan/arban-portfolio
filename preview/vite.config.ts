import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({ root: "preview", publicDir: false, base: "./", define: { "import.meta.env.VITE_PREVIEW": "true" }, plugins: [react(), viteSingleFile()], build: { outDir: "../preview-dist", emptyOutDir: true, assetsInlineLimit: 1e8 } });
