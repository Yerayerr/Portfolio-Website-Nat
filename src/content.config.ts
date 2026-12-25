import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects live as Markdown files in src/content/projects.
 * Add one by dropping in a new .md file (or use Pages CMS — see README).
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Data analysis', 'Automation', 'Research', 'Dashboard', 'Systems analysis', 'Business plan', 'UI/UX']),
    role: z.string().optional(),
    tools: z.array(z.string()).default([]),
    outcome: z.string().optional(),
    cover: z.string().optional(),
    coverPosition: z.string().optional(),
    link: z.string().optional(),
    linkLabel: z.string().optional(),
    linkNote: z.string().optional(),
    video: z.string().optional(),
    videoPoster: z.string().optional(),
    videoCaption: z.string().optional(),
    gallery: z
      .array(z.object({ src: z.string(), caption: z.string().optional(), wide: z.boolean().default(false) }))
      .default([]),
    // Which homepage lens a project shows under. A project can sit under both.
    brains: z.array(z.enum(['analyst', 'designer'])).default(['analyst']),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
