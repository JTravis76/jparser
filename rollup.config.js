import { defineConfig } from "rollup";
import typescript from "@rollup/plugin-typescript";
import resolve from "@rollup/plugin-node-resolve";

export default defineConfig({
  input: "src/app.ts",
  output: {
    name: "app",
    format: "iife",
    file: `./dist/app.js`,
    sourcemap: false,
    sourcemapFile: `./dist/app.js.map`
  },
  plugins: [
    typescript(),
    resolve()
  ]
});