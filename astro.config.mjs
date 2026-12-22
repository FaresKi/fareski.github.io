// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://fareski.github.io",
  integrations: [mdx(), sitemap()],
  prefetch: { prefetchAll: true },
  markdown: {
    // ```mermaid fences are left as plain <pre> blocks and drawn in the browser
    // by src/components/Mermaid.astro. Keep `math` excluded (Astro's default).
    syntaxHighlight: { type: "shiki", excludeLangs: ["mermaid", "math"] },
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark-dimmed" },
      wrap: false,
    },
  },
  vite: { plugins: [tailwindcss()] },
});
