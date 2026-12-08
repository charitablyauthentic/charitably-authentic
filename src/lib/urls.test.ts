import { describe, expect, it } from 'vitest';
import { buildPinUrl, withBase } from './urls';

describe('withBase', () => {
  it('handles root base', () => {
    expect(withBase('/about', '/')).toBe('/about');
  });
  it('handles a repo base with or without trailing slash', () => {
    expect(withBase('/about', '/site/')).toBe('/site/about');
    expect(withBase('about', '/site')).toBe('/site/about');
  });
  it('returns the base itself for root path', () => {
    expect(withBase('/', '/')).toBe('/');
  });
});

describe('buildPinUrl', () => {
  it('encodes all parameters', () => {
    const url = new URL(
      buildPinUrl({
        pageUrl: 'https://x.org/stories/a?b=1',
        imageUrl: 'https://x.org/pin.jpg',
        description: 'Hope & help',
      }),
    );
    expect(url.origin + url.pathname).toBe('https://www.pinterest.com/pin/create/button/');
    expect(url.searchParams.get('url')).toBe('https://x.org/stories/a?b=1');
    expect(url.searchParams.get('description')).toBe('Hope & help');
  });
});
