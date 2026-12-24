import { PRODUCTS } from '@/shared/data/products';
import { CATEGORY_VISUALS } from '@/config/category-visuals';

// Product pictures. Files in /public/photos are free-licence stock photos from
// Pexels (free for commercial use, no credit needed), kept until the shop's own
// shots replace them. Files in /public/work are cut from the shop's own images.

const P = (id: string) => `/photos/${id}.webp`;

export const PRODUCT_PHOTOS: Record<string, string> = {
  // Business stationery
  'letterheads': P('11650187'),
  'envelopes': '/work/envelopes.webp',
  'bill-books': P('5900074'),
  'invoice-books': P('8872719'),
  'cash-receipts': P('4968381'),
  'files-folders': P('8468119'),
  'id-cards': P('8761297'),
  // Certificates and awards (own images)
  'custom-certificates': '/work/custom-certificates.webp',
  'awards': '/work/awards.webp',
  // Marketing
  'flyers-pamphlets': P('7580848'),
  'brochures-catalogues': P('8527652'),
  'menu-printing': P('14867242'),
  'tent-cards': P('8112906'),
  'danglers': P('12384837'),
  'wobblers': P('18895422'),
  'posters': P('35875430'),
  'exhibition-poster-prints': P('7149338'),
  // Corporate branding
  'acrylic-name-boards': P('36894415'),
  'vinyl-wallpapers': '/work/vinyl-wallpapers.webp',
  'floor-graphics': '/work/floor-graphics.webp',
  'inshop-branding': P('30096221'),
  'custom-banners': '/work/custom-banners.webp',
  'decals': P('3964671'),
  // Exhibition and events
  'exhibition-backdrops': P('ref-banner-stand'),
  'collapsible-backdrops': P('40987443'),
  'promo-tables': P('40987444'),
  'canopies-tents': P('3195786'),
  'stage-backdrops': P('2177813'),
  // Signage
  '3d-led-acrylic': P('32540338'),
  'night-glow-signs': P('11966629'),
  'backlit-glow-sign': P('ref-round-sign'),
  // Glass and film
  'frosted-glass-film': P('ref-glass-frosting'),
  'one-way-vision-film': P('40325299'),
  'glass-printing': '/work/one-way-vision-film.webp',
  // Apparel
  'round-neck-tshirts': P('4440572'),
  'v-neck-tshirts': P('7432216'),
  'polo-tshirts': P('20763273'),
  'promotional-caps': P('18545451'),
  'golf-umbrellas': P('9742542'),
  // Photo and wall decor
  'photo-gallery-sets': P('41025123'),
  'wall-frames': P('38936048'),
  'canvas-printing': P('8662029'),
  'canvas-frames': P('ref-canvas-frames'),
  'acrylic-wall-clocks': P('19801745'),
  'classic-photo-frames': P('5997939'),
  'matte-photo-frames': P('33496065'),
  'acrylic-photo-frames': P('7501386'),
  'maps-photo-frames': P('34636331'),
  // Added so every product has a picture
  'prescription-pads': P('5407208'),
  'payment-vouchers': P('11364283'),
  'marathon-bibs': P('2567036'),
  'leaflets': P('6565757'),
  'table-branding': P('36624122'),
  'scientific-posters': P('7414268'),
  'sunpack-printing': P('7578849'),
  'flex-printing': P('6544553'),
  'fabric-printing': P('27893032'),
  'foam-sheets-sunboard': P('41023093'),
  'self-adhesive-vinyl': P('14602294'),
  'cloth-banners': P('3964466'),
  'aluminium-frames': P('26799445'),
  'covid-signages': P('5418952'),
  'non-tearable-banners': P('35273266'),
  'backlit-arch-gate': P('17979582'),
  'shape-cut-standees': P('1628111'),
  'easel-stands': P('8455341'),
  'sunboard-standees': P('3592892'),
  'promotional-flag': P('ref-feather-flags'),
  'shop-boards-flex': P('29911351'),
  'sunboard-signs': P('19418844'),
  'lollipop-signboards': P('6855079'),
  'vinyl-printing': P('26713346'),
  'single-fold-umbrellas': P('1146851'),
  'two-fold-umbrellas': P('268941'),
  'transparent-acrylic-frames': P('6633386'),
  'reverse-acrylic-frames': P('4185955'),
};

/** Wide category pictures, used on category tiles and page headers. */
export const CATEGORY_PHOTOS: Record<string, string> = {
  'business-stationery': '/work/envelopes.webp',
  'certificates-awards': '/work/certificates.webp',
  'marketing-promotional': '/photos/8527652-wide.webp',
  'corporate-branding': '/photos/5511129.webp',
  'exhibition-event': '/photos/40987442-wide.webp',
  'signage-glow': '/photos/32540338-wide.webp',
  'glass-film': '/photos/3801167-wide.webp',
  'apparel-accessories': '/photos/4440572-wide.webp',
  'photo-wall-decor': '/photos/41025123-wide.webp',
};

/** More pictures for each product page's swipe gallery (after its main picture). */
export const PRODUCT_GALLERY: Record<string, string[]> = {
  'floor-graphics': [P('31601977'), P('16052956')],
  'invoice-books': [P('35029019')],
  'cash-receipts': [P('35221791')],
  'promotional-caps': [P('4004227')],
  'matte-photo-frames': [P('10785030')],
  'prescription-pads': [P('8376193'), P('16204070')],
  'payment-vouchers': [P('17726647')],
  'marathon-bibs': [P('40254423'), P('41218498')],
  'leaflets': [P('6565761'), P('38752817')],
  'scientific-posters': [P('34774320')],
  'sunpack-printing': [P('7578855')],
  'fabric-printing': [P('6850486')],
  'foam-sheets-sunboard': [P('4473357')],
  'self-adhesive-vinyl': [P('40248674'), P('33708293')],
  'aluminium-frames': [P('6962749')],
  'covid-signages': [P('6999123'), P('6042289')],
  'non-tearable-banners': [P('25225528')],
  'backlit-arch-gate': [P('17983223'), P('17982964'), P('17979601')],
  'shape-cut-standees': [P('6670316')],
  'easel-stands': [P('41795798')],
  'promotional-flag': [P('19055067'), P('15645257')],
  'shop-boards-flex': [P('18390869'), P('20753380')],
  'sunboard-signs': [P('18895423'), P('16094258')],
  'lollipop-signboards': [P('28588774'), P('16074049')],
  'vinyl-printing': [P('10126663')],
  'single-fold-umbrellas': [P('3240914'), P('1451040')],
  'two-fold-umbrellas': [P('1486861'), P('12777284')],
  'transparent-acrylic-frames': [P('5797991')],
  'letterheads': [P('4544742')],
  'envelopes': [P('10652950'), P('4792671'), P('10866601')],
  'bill-books': [P('14647295')],
  'id-cards': [P('7648020')],
  'custom-certificates': [P('13771314'), P('11157986'), P('1007066')],
  'awards': [P('6532364'), P('30689698')],
  'flyers-pamphlets': [P('6565749'), P('7648514')],
  'menu-printing': [P('39994692'), P('33203942'), P('16548526')],
  'tent-cards': [P('37647495'), P('11027808')],
  'danglers': [P('7987589')],
  'wobblers': [P('9592528')],
  'posters': [P('3964580'), P('34384393')],
  'exhibition-poster-prints': [P('10597862')],
  'acrylic-name-boards': [P('7821344')],
  'vinyl-wallpapers': [P('1253951')],
  'inshop-branding': [P('16176573'), P('37080681')],
  'custom-banners': [P('9328748')],
  'decals': [P('17567386')],
  'exhibition-backdrops': [P('40987442'), P('35138560')],
  'canopies-tents': [P('15807347'), P('28886690')],
  'stage-backdrops': [P('2177814')],
  '3d-led-acrylic': [P('942317'), P('12468682')],
  'night-glow-signs': [P('7317298'), P('6835991')],
  'backlit-glow-sign': [P('4061549'), P('12534777'), P('11314420'), P('29373758')],
  'frosted-glass-film': [P('3801167'), P('5511129'), P('34823912')],
  'one-way-vision-film': [P('33342708'), P('5511093')],
  'glass-printing': [P('35254056')],
  'round-neck-tshirts': [P('7551442'), P('6646939'), P('33650433')],
  'v-neck-tshirts': [P('7475129')],
  'polo-tshirts': [P('4440574'), P('34334481')],
  'golf-umbrellas': [P('20376770')],
  'photo-gallery-sets': [P('5905067')],
  'wall-frames': [P('5490200')],
  'canvas-printing': [P('6434618'), P('1775114')],
  'canvas-frames': [P('4846089'), P('18254581')],
  'acrylic-wall-clocks': [P('6431858'), P('3283142'), P('2249964')],
  'classic-photo-frames': [P('8490174')],
  'maps-photo-frames': [P('7412076')],
  'files-folders': [P('6538616'), P('3791185')],
};

export const photoFor = (slug: string): string | undefined => PRODUCT_PHOTOS[slug];

/** All pictures for a product page: its main picture first, then the rest. */
export const galleryFor = (slug: string, main?: string): string[] =>
  [main ?? PRODUCT_PHOTOS[slug], ...(PRODUCT_GALLERY[slug] ?? [])].filter((x): x is string => Boolean(x));

/** A category's picture: its photo, else its cover, else the first of its products that has one. */
export const categoryPicture = (slug: string): string | undefined =>
  CATEGORY_PHOTOS[slug]
  ?? CATEGORY_VISUALS[slug as keyof typeof CATEGORY_VISUALS]?.cover
  ?? PRODUCTS.filter((p) => p.categorySlug === slug).map((p) => PRODUCT_PHOTOS[p.slug]).find(Boolean);

/** A short list for the moving rows on Home: one good picture each, no repeats. */
export const FEATURED = [
  // Put first, the way the shop wants them seen
  'custom-banners', 'flex-printing', 'photo-gallery-sets', 'glass-printing', 'canvas-printing',
  'letterheads', 'brochures-catalogues', 'id-cards', 'menu-printing', 'tent-cards', 'awards',
  '3d-led-acrylic', 'exhibition-backdrops', 'round-neck-tshirts',
  'acrylic-name-boards', 'frosted-glass-film', 'canopies-tents', 'promotional-caps',
  'invoice-books', 'acrylic-wall-clocks', 'stage-backdrops', 'polo-tshirts', 'night-glow-signs',
];
