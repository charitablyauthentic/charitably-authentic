import { getCollection, type CollectionEntry } from 'astro:content';
import { visibleGuides } from './guides';
import { isPublishable, sortByNewest } from './stories';

export type Story = CollectionEntry<'stories'>;

/** Drafts show in `astro dev` or when SHOW_DRAFTS=true, never in a normal production build. */
const showDrafts = import.meta.env.DEV || import.meta.env['SHOW_DRAFTS'] === 'true';

/** Guides visible on this build. */
export const guides = visibleGuides(showDrafts);

/**
 * Stories visible on this build. Gated stories follow the same rule as drafts.
 */
export async function getVisibleStories(): Promise<Story[]> {
  const all = await getCollection('stories', (s) => showDrafts || isPublishable(s.data));
  return sortByNewest(all, (s) => s.data.publishDate);
}
