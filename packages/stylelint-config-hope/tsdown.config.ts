import { defineConfig } from "tsdown";

export default defineConfig({
  entry: "./src/index.ts",
  outDir: "./dist",
  format: ["cjs", "esm"],
  fixedExtension: false,
  target: "node22",
  dts: {
    cjsDefault: false,
  },
  minify: true,
  shims: true,
  outputOptions: {
    exports: "named",
  },
  deps: {
    alwaysBundle: ["import-meta-resolve"],
    onlyBundle: false,
  },
});
