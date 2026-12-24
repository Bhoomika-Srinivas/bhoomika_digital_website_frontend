import { PRODUCTS } from '@/shared/data/products';
import { CATEGORY_VISUALS } from '@/config/category-visuals';

// Product pictures. Files in /public/photos are free-licence stock photos from
// Pexels (free for commercial use, no credit needed), kept until the shop's own
// shots replace them. Files in /public/work are cut from the shop's own images.
// A product not listed here shows a plain tile.

const P = (id: string) => `/photos/${id}.webp`;

export const PRODUCT_PHOTOS: Record<string, string> = {
  // Business stationery
  'letterheads': P('5420902'),
  'envelopes': P('10202993'),
  'bill-books': P('5706020'),
  'invoice-books': P('5706020'),
  'cash-receipts': P('5706020'),
  'payment-vouchers': P('5706020'),
  'prescription-pads': P('5712451'),
  'files-folders': P('5712451'),
  'id-cards': P('8761297'),
  // Certificates and awards (own images)
  'custom-certificates': '/work/custom-certificates.webp',
  'awards': '/work/awards.webp',
  // Marketing
  'flyers-pamphlets': P('7580848'),
  'leaflets': P('7580848'),
  'brochures-catalogues': P('8527652'),
  'menu-printing': P('14867242'),
  'tent-cards': P('8112906'),
  'table-branding': P('8112906'),
  'danglers': P('12384837'),
  'wobblers': P('18895422'),
  'posters': P('6373686'),
  'scientific-posters': P('6373686'),
  'exhibition-poster-prints': P('6373486'),
  'flex-printing': '/work/custom-banners.webp',
  // Corporate branding
  'acrylic-name-boards': P('36894415'),
  'vinyl-wallpapers': '/work/vinyl-wallpapers.webp',
  'floor-graphics': '/work/floor-graphics.webp',
  'foam-sheets-sunboard': P('6373681'),
  'aluminium-frames': P('6373486'),
  'inshop-branding': P('30096221'),
  'custom-banners': '/work/custom-banners.webp',
  'decals': P('3964671'),
  // Exhibition and events
  'exhibition-backdrops': P('40987442'),
  'collapsible-backdrops': P('40987443'),
  'promo-tables': P('40987444'),
  'canopies-tents': P('3195786'),
  'stage-backdrops': P('2177813'),
  'easel-stands': P('6373686'),
  // Signage
  '3d-led-acrylic': P('32540338'),
  'night-glow-signs': P('11966629'),
  'backlit-glow-sign': P('4061549'),
  'shop-boards-flex': P('30096221'),
  'sunboard-signs': P('18895422'),
  // Glass and film
  'frosted-glass-film': P('3801167'),
  'one-way-vision-film': P('40325299'),
  'glass-printing': '/work/one-way-vision-film.webp',
  // Apparel
  'round-neck-tshirts': P('4440572'),
  'v-neck-tshirts': P('7432216'),
  'polo-tshirts': P('20763273'),
  'promotional-caps': P('18545451'),
  'golf-umbrellas': P('9742542'),
  'single-fold-umbrellas': P('9742542'),
  'two-fold-umbrellas': P('9742542'),
  // Photo and wall decor
  'photo-gallery-sets': P('41025123'),
  'wall-frames': P('41025123'),
  'canvas-printing': P('6373534'),
  'canvas-frames': P('6373534'),
  'acrylic-wall-clocks': P('19801745'),
  'classic-photo-frames': P('6373486'),
  'matte-photo-frames': P('6373486'),
  'acrylic-photo-frames': P('6373686'),
};

/** Wide category pictures, used on category tiles and page headers. */
export const CATEGORY_PHOTOS: Record<string, string> = {
  'business-stationery': '/photos/10202993-wide.webp',
  'certificates-awards': '/certificates-awards-cover.webp',
  'marketing-promotional': '/photos/8527652-wide.webp',
  'corporate-branding': '/photos/36894415-wide.webp',
  'exhibition-event': '/photos/40987442-wide.webp',
  'signage-glow': '/photos/32540338-wide.webp',
  'glass-film': '/photos/3801167-wide.webp',
  'apparel-accessories': '/photos/4440572-wide.webp',
  'photo-wall-decor': '/photos/41025123-wide.webp',
};

export const photoFor = (slug: string): string | undefined => PRODUCT_PHOTOS[slug];

/** A category's picture: its photo, else its cover, else the first of its products that has one. */
export const categoryPicture = (slug: string): string | undefined =>
  CATEGORY_PHOTOS[slug]
  ?? CATEGORY_VISUALS[slug as keyof typeof CATEGORY_VISUALS]?.cover
  ?? PRODUCTS.filter((p) => p.categorySlug === slug).map((p) => PRODUCT_PHOTOS[p.slug]).find(Boolean);

/** A short list for the moving rows on Home: one good picture each, no repeats. */
export const FEATURED = [
  'letterheads', 'brochures-catalogues', 'id-cards', 'menu-printing', 'tent-cards', 'awards',
  '3d-led-acrylic', 'exhibition-backdrops', 'round-neck-tshirts', 'photo-gallery-sets',
  'acrylic-name-boards', 'frosted-glass-film', 'canopies-tents', 'promotional-caps',
  'envelopes', 'acrylic-wall-clocks', 'stage-backdrops', 'polo-tshirts', 'night-glow-signs', 'canvas-printing',
];
