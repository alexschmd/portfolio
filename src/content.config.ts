import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string().trim().min(1),
    summary: z.string().trim().min(1),
    /** One or two sentences shown when the project is expanded. */
    details: z.string().trim().min(1).optional(),
    date: z.coerce.date().optional(),
    tags: z
      .array(z.string().trim().min(1))
      .default([])
      .transform((tags) => Array.from(new Set(tags))),
    liveUrl: z.url().optional(),
    repoUrl: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

/** Privacy policies of apps, one file per app and language, see README. */
const privacy = defineCollection({
  loader: glob({
    pattern: "*.{de,en}.md",
    base: "./src/content/privacy",
    // Keeps the dot in "lodge.de", which the default would drop.
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    app: z.string().trim().min(1),
    updated: z.coerce.date(),
  }),
});

export const collections = { projects, privacy };
