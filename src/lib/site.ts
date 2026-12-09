/** Site-wide settings. Keep personal names out of here: this text is public. */
export const SITE = {
  name: 'Charitably Authentic',
  tagline: 'Small charities. Real people. A little hope.',
  description:
    'Stories of small, local charities and the everyday people who keep them going, starting in Dallas-Fort Worth.',
  region: 'Dallas-Fort Worth, Texas',
  locale: 'en_US',
  /** Public contact address for charities. Set before launch; leave empty to hide email links. */
  contactEmail: 'beltenlyor@gmail.com',
  /** Public Pinterest profile URL. Set once the account is live. */
  pinterestUrl: 'https://www.pinterest.com/charitablyauthentic/',
} as const;
