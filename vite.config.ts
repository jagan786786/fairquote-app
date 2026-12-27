import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

/** Without VITE_APP_URL every link into the app points at localhost: never publish that. */
function checkAppUrl(mode: string) {
  if (loadEnv(mode, import.meta.dirname, "VITE_").VITE_APP_URL) return;
  const message = "VITE_APP_URL is not set, so links into the app go to http://localhost:3000.";
  if (process.env.VERCEL || process.env.NETLIFY || process.env.CF_PAGES) {
    throw new Error(`${message} Set it in the host's build settings.`);
  }
  console.warn(`Warning: ${message}`);
}

export default defineConfig(({ command, mode }) => {
  if (command === "build") checkAppUrl(mode);
  return {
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
  };
});
