import type { ImageMetadata } from 'astro';
import type { GuideSlug } from '../lib/guides';
import bakeSaleTable from '../assets/guides/bake-sale-table.jpg';
import carePackage from '../assets/guides/care-package.jpg';
import churchPotluck from '../assets/guides/church-potluck.jpg';
import cookieStack from '../assets/guides/cookie-stack.jpg';
import kneadingDough from '../assets/guides/kneading-dough.jpg';
import knittingSocks from '../assets/guides/knitting-socks.jpg';
import packedBags from '../assets/guides/packed-bags.jpg';
import thankYouCard from '../assets/guides/thank-you-card.jpg';
import yardSale from '../assets/guides/yard-sale.jpg';

/** A photo on a guide page. Every one is credited at the foot of its page. */
export interface Photo {
  src: ImageMetadata;
  alt: string;
  /** Which part to keep in frame when the photo is cropped, e.g. '50% 30%'. */
  position?: string;
  /** Keep a square hero square on narrow screens, when a crop would cut things off. */
  square?: boolean;
  credit: { subject: string; by: string; url?: string; license?: { name: string; url: string } };
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const cc = (name: string, path: string) => ({
  name,
  url: `https://creativecommons.org/${path}/`,
});
const CC0 = cc('CC0', 'publicdomain/zero/1.0');

export const photos = {
  'fundraising-ideas-for-small-nonprofits': {
    hero: {
      src: churchPotluck,
      alt: 'A long table of homemade cakes, pies and hot dishes at a church potluck, with people filling their plates',
      position: '40% 100%',
      credit: {
        subject: 'church potluck',
        by: 'Nehrams2020',
        url: commons('Potluck06.jpg'),
        license: cc('CC BY-SA 3.0', 'licenses/by-sa/3.0'),
      },
    },
    note: {
      src: thankYouCard,
      alt: 'An orange thank-you card on a stone table beside a fountain pen',
      position: '35% 50%',
      credit: {
        subject: 'thank-you card',
        by: 'Aaron Burden',
        url: commons('Thank_you!_(Unsplash).jpg'),
        license: CC0,
      },
    },
    yard: {
      src: yardSale,
      alt: 'Secondhand things ready to sell: a lamp, books, a teddy bear, dresses on a rail and shoes',
      credit: {
        subject: 'yard sale',
        by: 'ResaJoan',
        url: commons('Yard_sale,_rummage_sale,_garage_sale,_tag_sale,_charity_sale_-_vertical.jpg'),
        license: CC0,
      },
    },
  },
  'bake-sale-ideas': {
    hero: {
      src: cookieStack,
      alt: 'Three thick chocolate chip cookies stacked on a wooden table',
      position: '70% 60%',
      credit: {
        subject: 'cookies',
        by: 'Lisa Fotios',
        url: commons('Cookie_stack.jpg'),
        license: CC0,
      },
    },
    baking: {
      src: kneadingDough,
      alt: 'Hands kneading dough on a floured kitchen table',
      position: '55% 50%',
      credit: {
        subject: 'kneading dough',
        by: 'Shixart1985',
        url: commons('Baker_woman%27s_hands_kneading_bread_dough.jpg'),
        license: cc('CC BY 2.0', 'licenses/by/2.0'),
      },
    },
    table: {
      src: bakeSaleTable,
      alt: 'A bake sale table outdoors: cakes and a pie under covers on a raised back row, with bagged cookies, brownies, muffins, loaves and a money jar in front',
      position: '75% 50%',
      credit: { subject: 'bake sale table', by: 'made with AI' },
    },
  },
  'homeless-care-package-ideas': {
    hero: {
      src: carePackage,
      square: true,
      alt: 'Care package items laid out around an empty zip bag: two pairs of socks, toothbrush, toothpaste, soap, comb, lip balm, tissues, water, crackers, a pull-tab can, a hat, gloves and a blank card',
      position: '50% 50%',
      credit: { subject: 'care package', by: 'made with AI' },
    },
    socks: {
      src: knittingSocks,
      alt: 'Weathered hands knitting a teal wool sock',
      position: '50% 50%',
      credit: {
        subject: 'knitting a sock',
        by: 'Sadarama',
        url: commons('Oma_strickt_Str%C3%BCmpfe.jpg'),
        license: cc('CC BY-SA 4.0', 'licenses/by-sa/4.0'),
      },
    },
    packing: {
      src: packedBags,
      alt: 'Eight clear zip bags packed with socks, water, snacks and toiletries on a folding table, beside a box of knit hats and gloves',
      position: '11% 50%',
      credit: { subject: 'packed bags', by: 'made with AI' },
    },
  },
} satisfies Record<GuideSlug, { hero: Photo } & Record<string, Photo>>;
