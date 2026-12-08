/** Join the configured base path with a site-relative path, e.g. withBase('/about') -> '/repo/about'. */
export function withBase(path: string, base: string = import.meta.env.BASE_URL): string {
  const trimmedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const trimmedPath = path.startsWith('/') ? path : `/${path}`;
  return `${trimmedBase}${trimmedPath}` || '/';
}

/** Build a Pinterest "Save" link for a page. */
export function buildPinUrl(opts: {
  pageUrl: string;
  imageUrl: string;
  description: string;
}): string {
  const params = new URLSearchParams({
    url: opts.pageUrl,
    media: opts.imageUrl,
    description: opts.description,
  });
  return `https://www.pinterest.com/pin/create/button/?${params.toString()}`;
}
