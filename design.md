# Design: Charitably Authentic

The locked system. Read this before changing how a page looks. Change it on purpose; the file is the rule.

## System

- Genre: editorial. Theme: brand, taken from the heart-and-sprout logo.
- Posture: committed. Every page opens on the logo's terracotta, then turns to cream paper.
- Shape: the home page is a full-screen headline beside the logo. Other pages open with a shorter band.

## Tokens

`src/styles/tokens.css` is the source of truth for every color, font and size. No literal colors anywhere else.

- Field and accent: terracotta. Paper: cream. Second band: leaf green. Text and footer: warm near-black.
- Type: Inclusive Sans throughout, 700 for headings and 400 for text. It is self-hosted in `src/assets/fonts` (SIL Open Font License), so pages make no third-party requests.

## Controls

- Primary: filled pill, 48px tall. One per page: the first way to help on a story, the main action elsewhere.
- Secondary: outlined pill, same height.

## Motion

- The sprout grows once when the home page loads. Nothing else moves, and it holds still under reduced motion.

## Guides

- Guide pages open on the terracotta with the text on the left and one photo on the right. Under that, lead with something the reader can use: a table, a price list, signs to copy, a checklist to print.
- Guide photos show things and hands, never a person presented as someone who needs help. Use openly licensed photos first, and generated ones only when nothing free fits. Credit every photo at the foot of the page and say when one was made with AI.
- Styles are in `src/styles/guides.css`.

## Do not

- No small label above a heading, no all-caps labels, no dots joining facts, no arrows on links.
- No stock photos standing in for a charity. Only photos the charity shared.
- No invented numbers or quotes.
