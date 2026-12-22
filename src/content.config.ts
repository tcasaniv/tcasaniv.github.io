import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const author = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/author" }),
  schema: ({ image }) =>
    z.object({
      firstname: z.string(),
      lastname: z.string(),
      avatar: image().refine((img) => typeof img === "string" || img.width >= 96, {
        message: "Author avatar image must be at least 96 pixels wide!",
      }),
      // socials
      twitter: z.string().optional(),
      github: z.string().optional(),
      linkedin: z.string().optional(),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      id: z.string().min(1).max(120),
      authors: z.array(z.string()).default(["anonymous"]), // the same as the filename without the extension
      categories: z.array(z.string()).default([]), // the same as the filename without the extension
      title: z.string(),
      draft: z.boolean().default(false),
      description: z.string(),
      // Transform string to Date object
      pubDate: z
        .string()
        .or(z.date())
        .transform((val) => new Date(val)),
      updatedDate: z
        .string()
        .optional()
        .transform((str) => (str ? new Date(str) : undefined)),
      heroImage: image(),
    }),
});

const categorie = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/categorie" }),
  schema: z.object({
    title: z.string(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pdf: z.string().optional(),
  }),
});

export const collections = { blog, author, categorie, projects };
