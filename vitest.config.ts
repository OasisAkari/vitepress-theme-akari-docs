import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // SFC tests need the Vue plugin; VitePress bundles the same plugin for site builds.
  plugins: [vue()],
  test: {
    server: {
      deps: {
        // Its ESM build has extensionless relative imports, which Node cannot
        // load on its own; Vite resolves them, as it does in the site build.
        inline: ["@material/material-color-utilities"],
      },
    },
  },
});
