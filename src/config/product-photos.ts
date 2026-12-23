import { PRODUCTS } from '@/shared/data/products';
import { CATEGORY_VISUALS } from '@/config/category-visuals';

// Real product pictures in /public/work, cut from the shop's own sample shots.
// A product listed here shows its picture; any other shows a plain name tile.

export const PRODUCT_PHOTOS: Record<string, string> = {
  'letterheads': '/work/letterheads.webp',
  'envelopes': '/work/envelopes.webp',
  'files-folders': '/work/files-folders.webp',
  'custom-certificates': '/work/custom-certificates.webp',
  'awards': '/work/awards.webp',
  'flyers-pamphlets': '/work/flyers-pamphlets.webp',
  'leaflets': '/work/leaflets.webp',
  'brochures-catalogues': '/work/brochures-catalogues.webp',
  'danglers': '/work/danglers.webp',
  'wobblers': '/work/wobblers.webp',
  'inshop-branding': '/work/inshop-branding.webp',
  'frosted-glass-film': '/work/frosted-glass-film.webp',
  'one-way-vision-film': '/work/one-way-vision-film.webp',
  'vinyl-wallpapers': '/work/vinyl-wallpapers.webp',
  'acrylic-name-boards': '/work/acrylic-name-boards.webp',
  'floor-graphics': '/work/floor-graphics.webp',
  'aluminium-frames': '/work/aluminium-frames.webp',
  'custom-banners': '/work/custom-banners.webp',
};

export const photoFor = (slug: string): string | undefined => PRODUCT_PHOTOS[slug];

/** A category's picture: its cover photo, else the first of its products that has one. */
export const categoryPicture = (slug: string): string | undefined =>
  CATEGORY_VISUALS[slug as keyof typeof CATEGORY_VISUALS]?.cover
  ?? PRODUCTS.filter((p) => p.categorySlug === slug).map((p) => PRODUCT_PHOTOS[p.slug]).find(Boolean);
