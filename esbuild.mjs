import { context, build } from "esbuild"

const watch = process.argv.includes("--watch")

const entries = {
  "dist/run/index": "src/main.ts",
  "dist/post_run/index": "src/post_main.ts",
}

const options = {
  entryPoints: entries,
  outdir: ".",
  bundle: true,
  platform: "node",
  target: "node24",
  format: "esm",
  outExtension: { ".js": ".js" },
  sourcemap: false,
  legalComments: "none",
  logLevel: "info",
  // Some CommonJS dependencies call require() on Node built-ins, which isn't defined in ESM bundles.
  banner: {
    js: "import { createRequire as __createRequire } from 'node:module';\nconst require = __createRequire(import.meta.url);",
  },
}

if (watch) {
  const ctx = await context(options)
  await ctx.watch()
} else {
  await build(options)
}
