import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/blog', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      categories: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
      legacyUrl: z.string().optional(),
      series: z.string().optional(),
      seriesPart: z.number().optional(),
    }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    org: z.string(),
    role: z.string(),
    sector: z.enum(['Mobility', 'Aviation', 'Media', 'Education', 'AI engineering', 'Research']),
    summary: z.string(),
    skills: z.array(z.string()).default([]),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    current: z.boolean().default(false),
    link: z.string().url().optional(),
    linkLabel: z.string().optional(),
  }),
});

export const collections = { blog, portfolio };
