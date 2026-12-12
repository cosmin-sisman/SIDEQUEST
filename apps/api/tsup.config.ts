import { defineConfig } from "tsup";

// One CommonJS bundle: NestJS needs decorator metadata (tsup emits it through @swc/core because
// tsconfig sets emitDecoratorMetadata), and the workspace packages are TypeScript source, so they
// are bundled in rather than built on their own.
export default defineConfig({
  entry: { main: "src/main.ts" },
  format: ["cjs"],
  platform: "node",
  target: "node24",
  sourcemap: true,
  clean: true,
  noExternal: [/^@sidequest\//],
});
