import swc from "unplugin-swc";
import { defineConfig } from "vitest/config";

// SWC compiles the tests too, so NestJS sees the same decorator metadata as in the bundle.
export default defineConfig({
  plugins: [swc.vite({ module: { type: "es6" } })],
  test: { include: ["src/**/*.test.ts"] },
});
