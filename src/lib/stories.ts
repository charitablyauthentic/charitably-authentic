/**
 * Pure story helpers, kept free of Astro imports so they are easy to unit test.
 */

export interface StoryMeta {
  draft: boolean;
  publishDate: Date;
  consent: 'granted-full' | 'granted-limited' | 'pending' | 'declined';
  preview: 'not-requested' | 'requested' | 'approved' | 'changes-requested';
}

/**
 * A story is public only if it is not a draft, consent is granted, any requested
 * preview is approved, and its publish date has arrived.
 * Mirrors the publish gate in the content catalog.
 */
export function isPublishable(story: StoryMeta, now: Date = new Date()): boolean {
  if (story.draft) return false;
  if (story.consent !== 'granted-full' && story.consent !== 'granted-limited') return false;
  if (story.preview === 'requested' || story.preview === 'changes-requested') return false;
  return story.publishDate.getTime() <= now.getTime();
}

/** Newest first. Returns a new array. */
export function sortByNewest<T>(items: readonly T[], getDate: (item: T) => Date): T[] {
  return [...items].sort((a, b) => getDate(b).getTime() - getDate(a).getTime());
}

/** Rough reading time in minutes (minimum 1). */
export function readingMinutes(text: string, wordsPerMinute = 220): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
