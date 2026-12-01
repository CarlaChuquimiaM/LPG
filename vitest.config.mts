import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

// Pruebas unitarias y de integración (sin e2e). Guía: node_modules/next/dist/docs/01-app/02-guides/testing/vitest.md
export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./pruebas/preparar.ts"],
    include: ["pruebas/**/*.test.{ts,tsx}"],
  },
});
