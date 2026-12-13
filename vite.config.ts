import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
  build: {
    target: "es2022",
    // One small vendor chunk for React and the router, so page code can change without
    // invalidating the cached framework code.
    rollupOptions: {
      output: {
        manualChunks: (id) =>
          id.includes("node_modules/react") || id.includes("node_modules/react-router")
            ? "vendor"
            : undefined,
      },
    },
  },
});
