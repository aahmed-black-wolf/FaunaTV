import path from "node:path";
import { defineConfig } from "vitest/config";

const at = (file: string) => path.resolve(import.meta.dirname, file);

export default defineConfig({
  resolve: {
    alias: {
      "@": at("src"),
      // The real package throws outside a React Server Components build.
      "server-only": at("node_modules/server-only/empty.js"),
    },
  },
  test: { include: ["tests/**/*.test.ts"], restoreMocks: true, unstubGlobals: true },
});
