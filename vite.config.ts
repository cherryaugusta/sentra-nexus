import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src")
    }
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/tests/setup.ts",
    globals: true,
    css: true,
    include: [
      "src/tests/unit/**/*.test.{ts,tsx}",
      "src/tests/integration/**/*.test.{ts,tsx}",
      "src/tests/contract/**/*.test.{ts,tsx}"
    ],
    exclude: ["src/tests/e2e/**", "node_modules/**", "dist/**"],
    coverage: {
      reporter: ["text", "html", "json-summary"],
      reportsDirectory: "./coverage"
    }
  }
});
