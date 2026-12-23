import type { ReactElement } from 'react';
import { DEFAULT_BRAND, useBrand } from '@/store/brand-store';
import type { ArtProps } from './parts';
import {
  Award, Bib, Brochure, BusinessCards, Certificate, Dangler, Envelope, Flyer, Folder, IdCard,
  Letterhead, Menu, Pad, Poster, Stickers, TentCard, Wobbler,
} from './print-art';
import {
  ArchGate, Backdrop, Banner, Canopy, Flag, FloorGraphic, Glass, Lollipop, NameBoard, Neon,
  PromoTable, Shopfront, Standee, Sunboard, Wallpaper,
} from './space-art';
import { Canvas, Cap, Clock, Frame, PrintRoll, Tee, Umbrella } from './goods-art';

type Art = [(props: ArtProps) => ReactElement, variant?: string];

/** Which drawing represents each product, by product slug. */
const ART: Record<string, Art> = {
  'business-cards': [BusinessCards],
  'bill-books': [Pad, 'Bill'],
  'invoice-books': [Pad, 'Tax invoice'],
  'prescription-pads': [Pad, 'Rx'],
  'cash-receipts': [Pad, 'Cash receipt'],
  'payment-vouchers': [Pad, 'Payment voucher'],
  'letterheads': [Letterhead],
  'envelopes': [Envelope],
  'files-folders': [Folder],
  'id-cards': [IdCard],
  'custom-certificates': [Certificate],
  'awards': [Award],
  'marathon-bibs': [Bib],
  'flyers-pamphlets': [Flyer],
  'leaflets': [Flyer],
  'brochures-catalogues': [Brochure],
  'menu-printing': [Menu],
  'tent-cards': [TentCard],
  'danglers': [Dangler],
  'wobblers': [Wobbler],
  'table-branding': [PromoTable, 'cloth'],
  'posters': [Poster],
  'scientific-posters': [Poster, 'science'],
  'exhibition-poster-prints': [Poster, 'frame'],
  'sunpack-printing': [Sunboard],
  'flex-printing': [Banner],
  'fabric-printing': [Banner, 'cloth'],
  'foam-sheets-sunboard': [Sunboard],
  'acrylic-name-boards': [NameBoard],
  'vinyl-wallpapers': [Wallpaper],
  'self-adhesive-vinyl': [Stickers],
  'cloth-banners': [Banner, 'cloth'],
  'floor-graphics': [FloorGraphic],
  'aluminium-frames': [Poster, 'frame'],
  'covid-signages': [Poster, 'notice'],
  'inshop-branding': [Shopfront],
  'custom-banners': [Banner],
  'non-tearable-banners': [Banner],
  'decals': [Stickers],
  'backlit-arch-gate': [ArchGate],
  'exhibition-backdrops': [Backdrop],
  'stage-backdrops': [Backdrop, 'stage'],
  'collapsible-backdrops': [Backdrop, 'fold'],
  'easel-stands': [Standee, 'easel'],
  'shape-cut-standees': [Standee, 'shape'],
  'sunboard-standees': [Standee],
  'canopies-tents': [Canopy],
  'promo-tables': [PromoTable],
  'promotional-flag': [Flag],
  '3d-led-acrylic': [Neon],
  'backlit-glow-sign': [Shopfront, 'lit'],
  'night-glow-signs': [Neon, 'night'],
  'shop-boards-flex': [Shopfront],
  'sunboard-signs': [Sunboard],
  'lollipop-signboards': [Lollipop],
  'vinyl-printing': [PrintRoll],
  'frosted-glass-film': [Glass],
  'one-way-vision-film': [Glass, 'oneway'],
  'glass-printing': [Glass, 'print'],
  'polo-tshirts': [Tee, 'polo'],
  'round-neck-tshirts': [Tee],
  'v-neck-tshirts': [Tee, 'v'],
  'promotional-caps': [Cap],
  'golf-umbrellas': [Umbrella],
  'single-fold-umbrellas': [Umbrella],
  'two-fold-umbrellas': [Umbrella, 'fold'],
  'photo-gallery-sets': [Frame, 'gallery'],
  'transparent-acrylic-frames': [Frame, 'clear'],
  'maps-photo-frames': [Frame, 'map'],
  'acrylic-photo-frames': [Frame, 'acrylic'],
  'reverse-acrylic-frames': [Frame, 'reverse'],
  'classic-photo-frames': [Frame],
  'matte-photo-frames': [Frame, 'matte'],
  'wall-frames': [Frame, 'wall'],
  'acrylic-wall-clocks': [Clock],
  'canvas-frames': [Canvas],
  'canvas-printing': [Canvas, 'roll'],
};

/**
 * A drawn sample of a product, printed with the name and ink colour the visitor chose.
 * Add `image` to a product in products.ts to show a real photo in its place.
 */
export function ProductMockup({ slug, className, label }: { slug: string; className?: string; label?: string }) {
  const typed = useBrand((s) => s.name).trim();
  const ink = useBrand((s) => s.ink);
  const [Drawing, variant] = ART[slug] ?? [Poster];

  return (
    <svg viewBox="0 0 400 400" className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <Drawing b={{ name: typed || DEFAULT_BRAND, ink, own: typed !== '' }} v={variant} />
    </svg>
  );
}
