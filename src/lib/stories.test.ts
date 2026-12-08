import { describe, expect, it } from 'vitest';
import { formatDate, isPublishable, readingMinutes, sortByNewest, type StoryMeta } from './stories';

const base: StoryMeta = {
  draft: false,
  publishDate: new Date('2026-01-01'),
  consent: 'granted-full',
  preview: 'not-requested',
};
const now = new Date('2026-06-01');

describe('isPublishable', () => {
  it('publishes a consented, non-draft, past-dated story', () => {
    expect(isPublishable(base, now)).toBe(true);
  });
  it('accepts limited consent and an approved preview', () => {
    expect(isPublishable({ ...base, consent: 'granted-limited', preview: 'approved' }, now)).toBe(
      true,
    );
  });
  it.each([
    ['draft', { draft: true }],
    ['pending consent', { consent: 'pending' }],
    ['declined consent', { consent: 'declined' }],
    ['preview awaiting approval', { preview: 'requested' }],
    ['preview with changes requested', { preview: 'changes-requested' }],
    ['future publish date', { publishDate: new Date('2027-01-01') }],
  ] as const)('blocks %s', (_label, patch) => {
    expect(isPublishable({ ...base, ...patch } as StoryMeta, now)).toBe(false);
  });
});

describe('sortByNewest', () => {
  it('orders newest first without mutating input', () => {
    const a = { publishDate: new Date('2026-01-01') };
    const b = { publishDate: new Date('2026-03-01') };
    const input = [a, b];
    expect(sortByNewest(input, (x) => x.publishDate)).toEqual([b, a]);
    expect(input).toEqual([a, b]);
  });
});

describe('readingMinutes', () => {
  it('never returns less than 1', () => {
    expect(readingMinutes('')).toBe(1);
  });
  it('scales with word count', () => {
    expect(readingMinutes('word '.repeat(660))).toBe(3);
  });
});

describe('formatDate', () => {
  it('formats in UTC so dates do not shift by time zone', () => {
    expect(formatDate(new Date('2026-12-01'))).toBe('December 1, 2026');
  });
});
