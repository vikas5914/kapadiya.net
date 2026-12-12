// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";

import astroTakumi from "astro-takumi";
import { renderOpenGraphImage } from "./src/lib/ogRenderer";
import { deskShikiTheme } from "./src/lib/shikiTheme";
import * as fs from "fs";

const font = (/** @type {string} */ name) =>
  fs.readFileSync(`node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`);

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
          { name: "Bricolage Grotesque", data: font("bricolage-grotesque") },
          { name: "Hanken Grotesk", data: font("hanken-grotesk") },
        ],
        images: [{ src: "desk-studio", data: fs.readFileSync("src/assets/images/desk-studio.webp") }],
      },
      render: renderOpenGraphImage,
    }),
  ],
  markdown: {
    processor: satteri(),
    shikiConfig: {
      theme: deskShikiTheme,
    },
  },
  trailingSlash: "always",
  output: "static",
});
