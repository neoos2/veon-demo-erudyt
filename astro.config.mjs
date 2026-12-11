// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
// The demo is published in a sub-folder (GitHub Pages): CSS and the small scripts are inlined into index.html,
// and every asset path in the markup is relative (img/…, fonts/…, logo.svg), so no `base` is needed.
import { defineConfig } from "astro/config";

export default defineConfig({
  build: { inlineStylesheets: "always" },
  compressHTML: true,
  devToolbar: { enabled: false },
  scopedStyleStrategy: "class",
  vite: { build: { assetsInlineLimit: 16384 } },
});
