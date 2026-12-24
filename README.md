# Charitably Authentic website

Static site for stories about small, local charities. One page per story, built to be the
landing page for Pinterest pins.

- **Framework:** [Astro](https://astro.build) with React for interactive pieces (`client:*` islands).
  Every page ships as plain HTML, which is best for Pinterest previews and search.
- **Content:** one Markdown file per story in `src/content/stories/`, validated by a schema.
- **Hosting:** GitHub Pages now; a custom domain can be added later with no code changes.

## Requirements

Node 22 (see `.nvmrc`).

## Commands

| Command           | What it does                                                 |
| ----------------- | ------------------------------------------------------------ |
| `npm install`     | Install dependencies                                         |
| `npm run dev`     | Local dev server at http://localhost:4321 (shows drafts)     |
| `npm run build`   | Production build into `dist/` (hides drafts / gated stories) |
| `npm run preview` | Serve the built site                                         |
| `npm run verify`  | Format check, lint, type check, unit tests, build            |

`SHOW_DRAFTS=true npm run build` builds drafts too, for review.

## Adding a story

1. Copy `src/content/stories/example-neighborhood-pantry.md` to `src/content/stories/<slug>.md`.
   The file name becomes the URL: `/stories/<slug>/`. Use lowercase words and hyphens.
2. Put images in `src/assets/stories/`:
   - `hero`: wide photo (about 1600x1000).
   - `pinImage`: tall 2:3 image, 1000x1500, used for Pinterest. Optional; falls back to `hero`.
3. Fill in the front matter. `storyId` and `charity.id` match the content catalog (S0001, CH-0001).
4. Set the publish gate the same way as the catalog:
   - `consent`: `granted-full` or `granted-limited` to publish.
   - `preview`: if the charity asked to preview, set `approved` once they say yes.
   - `draft: false`.
   - `publishDate`: the story goes live on the first build on or after this date
     (the deploy workflow rebuilds daily).
5. Run `npm run verify`. A bad field fails the build with a clear message.

Never put anyone's personal name in site copy unless they have agreed to it in writing.

## Guides

Practical how-to pages at `/guides/<slug>/`, built for Pinterest pins to land on.

1. Add the title, summary and `draft: true` to `src/lib/guides.ts`.
2. Write the page in `src/guides/<slug>.astro` and register it in `src/pages/guides/[slug].astro`.
3. Put photos in `src/assets/guides/` and list them, with credits, in `src/guides/photos.ts`.
4. Review with `npm run dev`, then set `draft: false` to publish. Drafts never appear on the live
   site, and the Guides link in the menu shows up once one guide is live.

## SEO and Pinterest

Each story page has a canonical URL, Open Graph tags (Pinterest reads these), Article JSON-LD,
a `data-pin-media` hint pointing Pinterest at the tall pin image, and a "Save to Pinterest" button.
The site also publishes `/rss.xml` and `/sitemap-index.xml`.

## Publishing (from your computer)

One-time setup:

1. Install [Git](https://git-scm.com/downloads), [Node 22](https://nodejs.org) and the
   [GitHub CLI](https://cli.github.com).
2. Sign the GitHub CLI in as the **project** account: `gh auth login --web`
   (choose GitHub.com, HTTPS, and log in with the project account in the browser).
   If you also use a personal account, `gh auth switch` changes the active one.
3. In this folder: `npm install`.

Every time you publish:

```
npm run ship -- -m "Add story S0001"
```

The script shows which GitHub account it will use and asks you to confirm. Then it runs all
checks, commits, and pushes. The first run also creates the public repo `charitably-authentic`
and turns on GitHub Pages. The site appears at `https://<username>.github.io/charitably-authentic/`
a minute or two later.

Commits are authored as "Charitably Authentic" with the account's GitHub no-reply email, so no
personal name or email address ends up in the public history.

Options: `--repo <name>` (use `<username>.github.io` for a site at the root URL),
`--skip-verify`, `--yes` (no prompt).

`ci.yml` runs the same checks on pull requests and other branches. `deploy.yml` deploys on every
push to `main` and rebuilds once a day.

## Custom domain later

1. Buy the domain and add the DNS records GitHub lists for Pages.
2. **Settings → Pages → Custom domain**: enter it and turn on **Enforce HTTPS**.
3. Nothing else changes: the workflow reads the site URL and base path from Pages.
   Old `github.io` links redirect automatically.

## Project layout

```
src/
  content.config.ts   Story schema (the fields every story must have)
  content/stories/    One Markdown file per story
  assets/stories/     Story images (optimised at build time)
  components/         Seo.astro, StoryCard.astro, ShareButtons.tsx (React)
  layouts/            BaseLayout.astro
  lib/                Pure helpers + unit tests (publish gate, URLs, dates)
  pages/              Routes: /, /stories/[slug]/, /about/, /share-your-story/, /rss.xml
scripts/publish.mjs   npm run ship: commit + push as the project account
.github/workflows/    ci.yml (checks), deploy.yml (GitHub Pages)
```

## Before launch

- Set `contactEmail` and `pinterestUrl` in `src/lib/site.ts`.
- Replace the example story with a real one (the example is a draft and never goes live).
