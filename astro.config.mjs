// @ts-check
import { defineConfig } from "astro/config"
import starlight from "@astrojs/starlight"
import starlightCatppuccin from "@catppuccin/starlight"
import starlightContextualMenu from "starlight-contextual-menu"

// https://astro.build/config
export default defineConfig({
  site: "https://nitrrine.github.io",
  base: "/wiki",
  integrations: [
    starlight({
      plugins: [
        starlightCatppuccin({
          dark: { flavor: "macchiato", accent: "pink" },
          light: { flavor: "latte", accent: "pink" },
        }),
        starlightContextualMenu({
          actions: ["copy", "view", "chatgpt", "claude"],
        }),
      ],
      title: "Nitrrine's Wiki",
      sidebar: [
        {
          label: "Guides",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Example Guide", slug: "guides/example" },
          ],
        },
      ],
    }),
  ],
})
