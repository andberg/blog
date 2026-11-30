// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";

import mdx from "@astrojs/mdx";

/** @typedef {{ type: string, children?: MarkdownNode[] }} MarkdownNode */

function remarkUnwrapImages() {
  /** @param {MarkdownNode} tree */
  return function transform(tree) {
    /** @param {MarkdownNode} node */
    function visit(node) {
      if (!node.children) return;

      node.children = node.children.flatMap((child) => {
        if (
          child.type === "paragraph" &&
          child.children?.length === 1 &&
          child.children[0].type === "image"
        ) {
          return child.children;
        }

        visit(child);
        return [child];
      });
    }

    visit(tree);
  };
}

// https://astro.build/config
export default defineConfig({
  site: "https://storydriven.net",
  base: "/",
  markdown: {
    processor: unified({
      remarkPlugins: [remarkUnwrapImages],
    }),
  },
  integrations: [mdx()],
});
