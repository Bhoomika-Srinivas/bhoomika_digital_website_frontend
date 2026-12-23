import type { CategorySlug } from '@/shared/types/models';

interface CategoryTheme {
  /** Tile colour behind this category's products. */
  ground: string;
  /** Text colour that reads on the ground. */
  on: string;
  /** Product slugs that best represent the category. */
  lead: [string, string, string];
}

export const CATEGORY_THEME: Record<CategorySlug, CategoryTheme> = {
  'business-stationery':   { ground: '#dca87c', on: '#2a1710', lead: ['letterheads', 'id-cards', 'invoice-books'] },
  'certificates-awards':   { ground: '#4a7d72', on: '#ffffff', lead: ['custom-certificates', 'awards', 'marathon-bibs'] },
  'marketing-promotional': { ground: '#ef6a5b', on: '#2a1710', lead: ['flyers-pamphlets', 'brochures-catalogues', 'danglers'] },
  'corporate-branding':    { ground: '#c4bfa9', on: '#2a1710', lead: ['inshop-branding', 'acrylic-name-boards', 'vinyl-wallpapers'] },
  'exhibition-event':      { ground: '#8f4a35', on: '#ffffff', lead: ['canopies-tents', 'promotional-flag', 'shape-cut-standees'] },
  'signage-glow':          { ground: '#3d1a11', on: '#ffffff', lead: ['3d-led-acrylic', 'backlit-glow-sign', 'lollipop-signboards'] },
  'glass-film':            { ground: '#a9c0b8', on: '#2a1710', lead: ['frosted-glass-film', 'one-way-vision-film', 'glass-printing'] },
  'apparel-accessories':   { ground: '#efcfa9', on: '#2a1710', lead: ['round-neck-tshirts', 'promotional-caps', 'golf-umbrellas'] },
  'photo-wall-decor':      { ground: '#d9a48f', on: '#2a1710', lead: ['photo-gallery-sets', 'acrylic-wall-clocks', 'canvas-frames'] },
};
