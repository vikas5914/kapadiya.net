// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";

import astroTakumi from "astro-takumi";
import { renderOpenGraphImage } from "./src/lib/ogRenderer";
import { framesShikiTheme } from "./src/lib/shikiTheme";
import * as fs from "fs";

// https://astro.build/config
export default defineConfig({
  site: "https://kapadiya.net",
  integrations: [
    react({
      experimentalReactChildren: true,
    }),
    mdx(),
    sitemap({
      serialize(item) {
        // The sitemap is written after the pages, so the posts API file is already there.
        /** @type {{ posts: { url: string, published: string, updated?: string }[] }} */
        const { posts } = JSON.parse(
          fs.readFileSync(new URL("./dist/api/posts.json", import.meta.url), "utf8"),
        );
        const post = posts.find(({ url }) => url === item.url);
        return post ? { ...item, lastmod: post.updated ?? post.published } : item;
      },
    }),
    astroTakumi({
      options: {
        fonts: [
          {
            name: "Anybody",
            data: fs.readFileSync(
              "node_modules/@fontsource-variable/anybody/files/anybody-latin-wdth-normal.woff2",
            ),
          },
          {
            name: "Spline Sans",
            data: fs.readFileSync(
              "node_modules/@fontsource-variable/spline-sans/files/spline-sans-latin-wght-normal.woff2",
            ),
          },
        ],
        images: [{ src: "frames-mark", data: fs.readFileSync("public/favicon.svg") }],
      },
      render: renderOpenGraphImage,
    }),
  ],
  markdown: {
    processor: satteri(),
    shikiConfig: {
      theme: framesShikiTheme,
    },
  },
  trailingSlash: "always",
  output: "static",
});
