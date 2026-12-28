import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    // Next.js runs "use cache" functions (like the footer's copyright year) on the server, so the browser
    // only gets the result. React can't render async components in the browser, so tests run them as normal functions.
    {
      name: "run-use-cache-functions-sync",
      enforce: "pre",
      transform(code, id) {
        if (!id.includes("/src/") || !code.includes('"use cache"')) return;
        return code.replace(/async function (\w+)\(\)\s*\{\s*"use cache";/g, "function $1() {");
      },
    },
    react(),
  ],
  // Resolves the "@/..." alias from tsconfig.json
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
