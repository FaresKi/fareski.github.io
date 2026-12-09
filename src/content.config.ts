import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const emptyToUndefined = (v: unknown) => (v === "" || v === null ? undefined : v);

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    // The CMS may write empty values for optional fields; treat them as absent.
    updatedDate: z.preprocess(emptyToUndefined, z.coerce.date().optional()),
    tags: z.preprocess((v) => (v == null || v === "" ? [] : v), z.array(z.string())),
    draft: z.boolean().default(false),
    comments: z.boolean().default(true),
  }),
});

export const collections = { blog };
