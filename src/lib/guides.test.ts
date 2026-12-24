import { describe, expect, it } from 'vitest';
import { GUIDES, visibleGuides, type Guide } from './guides';

const live: Guide = { ...GUIDES[0], draft: false };
const draft: Guide = { ...GUIDES[1], draft: true };

describe('visibleGuides', () => {
  it('hides drafts on the live site', () => {
    expect(visibleGuides(false, [live, draft])).toEqual([live]);
  });
  it('shows drafts when asked', () => {
    expect(visibleGuides(true, [live, draft])).toEqual([live, draft]);
  });
});

describe('GUIDES', () => {
  it('has unique, URL-safe slugs', () => {
    const slugs = GUIDES.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
});
