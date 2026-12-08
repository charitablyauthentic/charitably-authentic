import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One Markdown file per story in src/content/stories/.
 * The file name (without .md) becomes the URL slug: /stories/<slug>/
 * Field names line up with the content catalog (Stories / Consent tabs).
 */
const stories = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/stories' }),
  schema: ({ image }) =>
    z.object({
      /** Catalog story ID, e.g. S0001. */
      storyId: z.string().regex(/^S\d{4}$/),
      title: z.string().max(100),
      /** 1-2 sentences. Used for cards, meta description and pin description. */
      summary: z.string().max(300),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      draft: z.boolean().default(false),
      charity: z.object({
        /** Catalog charity ID, e.g. CH-0001. */
        id: z.string().regex(/^CH-\d{4}$/),
        name: z.string(),
        city: z.string(),
        county: z.string().optional(),
        website: z.url().optional(),
        donateUrl: z.url().optional(),
        volunteerUrl: z.url().optional(),
      }),
      event: z
        .object({
          name: z.string(),
          date: z.coerce.date(),
          location: z.string().optional(),
          url: z.url().optional(),
        })
        .optional(),
      pillar: z.enum(['Spotlight', 'Event Watch', 'How to Help', 'Faces of Giving', 'Small Wins']),
      tags: z.array(z.string()).default([]),
      /** Wide image for the story page and link previews. */
      hero: image(),
      heroAlt: z.string().min(1),
      /** Tall 2:3 image (1000x1500) for Pinterest. Falls back to hero. */
      pinImage: image().optional(),
      credit: z.string().optional(),
      /** Publish gate, mirrors the catalog. */
      consent: z.enum(['granted-full', 'granted-limited', 'pending', 'declined']),
      preview: z
        .enum(['not-requested', 'requested', 'approved', 'changes-requested'])
        .default('not-requested'),
    }),
});

export const collections = { stories };
