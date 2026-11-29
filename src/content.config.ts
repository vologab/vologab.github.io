import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // One Markdown file per post; a post's images live in a folder of the same name.
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Drafts show in `npm run dev` only; the published site leaves them out.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
