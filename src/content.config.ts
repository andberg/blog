import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articles = defineCollection({
  loader: glob({
    base: "./src/content/articles",
    pattern: "**/*.{md,mdx}",
    generateId: ({ entry }) => entry.replace(/\.(?:md|mdx)$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z
      .string()
      .regex(/^\/?articles\/.+/, "Article URL must start with 'articles/'.")
      .optional(),
    pubDate: z.date(),
    originalPubDate: z.date().optional(),
    contentType: z.enum(["article", "interview", "misc"]),
    language: z.enum(["sve", "eng"]),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = { articles };
