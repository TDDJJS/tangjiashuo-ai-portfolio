import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// A lightweight static build for Vercel. The interactive portfolio itself is
// client-side, so it does not need the Cloudflare worker used by Codex Sites.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "vercel-dist",
    emptyOutDir: true,
  },
});
