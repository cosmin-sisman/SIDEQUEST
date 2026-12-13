import { defineConfig, type Options } from "tsup";

// One CommonJS bundle: NestJS needs decorator metadata (tsup emits it through @swc/core because
// tsconfig sets emitDecoratorMetadata), and the workspace packages are TypeScript source, so they
// are bundled in rather than built on their own.
const bundle: Options = { format: ["cjs"], platform: "node", target: "node24", sourcemap: true, clean: true };

// What Nest and pg ask for only if it is installed. It is not, and they go on without it.
const ABSENT = "@nestjs/microservices|@nestjs/websockets|@nestjs/platform-express|@fastify/static|@fastify/view|class-transformer|class-validator|pg-native";

export default defineConfig([
  { ...bundle, entry: { main: "src/main.ts", "first-admin": "src/first-admin.ts" }, noExternal: [/^@sidequest\//] },
  // The function carries its dependencies: it is uploaded without node_modules.
  { ...bundle, entry: { index: "src/vercel.ts" }, outDir: "dist/vercel", sourcemap: false, noExternal: [new RegExp(`^(?!${ABSENT})`)], external: ABSENT.split("|"), footer: { js: "module.exports = module.exports.default;" } },
]);
