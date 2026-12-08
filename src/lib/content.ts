import { getCollection, type CollectionEntry } from 'astro:content';
import { isPublishable, sortByNewest } from './stories';

export type Story = CollectionEntry<'stories'>;

/**
 * Stories visible on this build. Drafts and gated stories show in `astro dev`
 * or when SHOW_DRAFTS=true, never in a normal production build.
 */
export async function getVisibleStories(): Promise<Story[]> {
  const showAll = import.meta.env.DEV || import.meta.env['SHOW_DRAFTS'] === 'true';
  const all = await getCollection('stories', (s) => showAll || isPublishable(s.data));
  return sortByNewest(all, (s) => s.data.publishDate);
}
