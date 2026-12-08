import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getVisibleStories } from '../lib/content';
import { SITE } from '../lib/site';
import { withBase } from '../lib/urls';

/** RSS feed. Pinterest can auto-create pins from this feed later. */
export async function GET(context: APIContext) {
  const stories = await getVisibleStories();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? 'http://localhost:4321',
    items: stories.map((s) => ({
      title: s.data.title,
      description: s.data.summary,
      pubDate: s.data.publishDate,
      link: withBase(`/stories/${s.id}/`),
      categories: [s.data.pillar, ...s.data.tags],
    })),
  });
}
