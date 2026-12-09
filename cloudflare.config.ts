import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "react-l0712",
    compatibilityDate: "2026-12-01",
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
