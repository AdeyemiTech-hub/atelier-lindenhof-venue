import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// Single-file build so the demo can be dropped straight onto Netlify.
export default defineConfig({
  base: "./",
  plugins: [react(), viteSingleFile()],
});
