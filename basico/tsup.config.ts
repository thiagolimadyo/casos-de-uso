import { defineConfig } from "tsup"

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  target: "node25",

  sourcemap: true,
  clean: true,

  splitting: false,
  outDir: "dist",

  dts: false,

  skipNodeModulesBundle: true,
})
