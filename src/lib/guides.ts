/**
 * The guide pages: practical how-to pages that Pinterest pins land on.
 * The text of each guide lives in src/guides/<slug>.astro and its photos in src/guides/photos.ts.
 * Kept free of Astro imports so it is easy to unit test.
 */

export interface GuideMeta {
  /** Becomes the URL: /guides/<slug>/ */
  slug: string;
  title: string;
  /** 1-2 sentences. Used for the page intro, cards, meta description and pin description. */
  summary: string;
  /** Label of the button in the page head. */
  action: string;
  /** Drafts show in `astro dev` or with SHOW_DRAFTS=true, never on the live site. */
  draft: boolean;
  /** Date the facts on the page were last checked, YYYY-MM-DD. */
  checked: string;
}

export const GUIDES = [
  {
    slug: 'fundraising-ideas-for-small-nonprofits',
    title: 'Easy fundraising ideas for small nonprofits',
    summary:
      'Ten ways to raise money with a few volunteers and almost no budget, sorted by what each one takes.',
    action: 'See the ten ideas',
    draft: false,
    checked: '2026-12-22',
  },
  {
    slug: 'bake-sale-ideas',
    title: 'Bake sale ideas that raise more',
    summary: 'How to set up the table, what to charge, and what to write on the signs.',
    action: 'Plan your bake sale',
    draft: false,
    checked: '2026-12-22',
  },
  {
    slug: 'homeless-care-package-ideas',
    title: 'Homeless care package ideas',
    summary: 'What to pack, what to skip, and how to find out what a shelter near you needs.',
    action: 'See what to pack',
    draft: false,
    checked: '2026-12-22',
  },
] as const satisfies readonly GuideMeta[];

export type GuideSlug = (typeof GUIDES)[number]['slug'];
export type Guide = GuideMeta & { slug: GuideSlug };

export function visibleGuides(
  showDrafts: boolean,
  guides: readonly Guide[] = GUIDES,
): readonly Guide[] {
  return guides.filter((g) => showDrafts || !g.draft);
}
