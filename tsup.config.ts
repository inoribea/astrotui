import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.tsx"],
  format: ["esm"],
  dts: true,
  target: "node18",
  clean: true,
  banner: { js: "#!/usr/bin/env node" },
});
