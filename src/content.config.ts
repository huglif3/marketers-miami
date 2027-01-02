import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const playbooks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/playbooks' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    date: z.union([z.string(), z.date()]).transform((value, ctx) => {
      const iso = value instanceof Date ? value.toISOString().slice(0, 10) : value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'date must be YYYY-MM-DD' });
        return z.NEVER;
      }
      return iso;
    }),
    author: z.string().min(1),
    handle: z
      .string()
      .min(1)
      .regex(/^@?[A-Za-z0-9_]{1,15}$/, 'handle must be an X handle'),
    affiliation: z.string().min(1).optional(),
    sourceUrl: z
      .string()
      .url()
      .refine(
        (value) => /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+\/?$/.test(value),
        'sourceUrl must be the original X post URL',
      ),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    date: z.union([z.string(), z.date()]).transform((value, ctx) => {
      const iso = value instanceof Date ? value.toISOString().slice(0, 10) : value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'date must be YYYY-MM-DD' });
        return z.NEVER;
      }
      return iso;
    }),
    author: z.string().min(1),
  }),
});

export const collections = { playbooks, blog };
