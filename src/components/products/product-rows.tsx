import { Link } from 'react-router-dom';
import { PRODUCTS } from '@/shared/data/products';
import { FEATURED, PRODUCT_PHOTOS } from '@/config/product-photos';
import type { Product } from '@/types';

// Two rows of product cards that keep moving, one to the left and one to the
// right. Hovering a row pauses it so a card can be picked.

type Tile = { key: string; name: string; to: string; img: string };

// Work the shop has no single product page for, linked to the closest category
const EXTRA: Record<string, Tile> = {
  hoardings: { key: 'hoardings', name: 'Hoardings', to: '/category/marketing-promotional', img: '/work/roadside-hoardings.webp' },
  vehicle: { key: 'vehicle', name: 'Vehicle LED & branding', to: '/category/marketing-promotional', img: '/photos/vehicle-branding.webp' },
};

const fromProduct = (p: Product): Tile => ({ key: p.slug, name: p.name, to: `/category/${p.categorySlug}/${p.slug}`, img: PRODUCT_PHOTOS[p.slug] });
const PICTURED: Tile[] = FEATURED.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter((p): p is Product => Boolean(p)).map(fromProduct);
// Big banners, hoardings, vehicle LED, then the rest of the highlights, then everything else
const ORDERED: Tile[] = [PICTURED[0], EXTRA.hoardings, EXTRA.vehicle, ...PICTURED.slice(1)];
const HALF = Math.ceil(ORDERED.length / 2);
const ROWS = [ORDERED.slice(0, HALF), ORDERED.slice(HALF)];

function Card({ t, copy = false }: { t: Tile; copy?: boolean }) {
  return (
    <Link to={t.to} tabIndex={copy ? -1 : undefined} className="group block shrink-0 w-[180px] md:w-[240px] mr-3 md:mr-5">
      <div className="aspect-square overflow-hidden bg-white" style={{ border: '1px solid #E2DED6' }}>
        <img src={t.img} alt={t.name} loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
      </div>
      <h3 className="font-display mt-2.5 text-[14px] md:text-[17px] text-[#0D0C14] leading-tight" style={{ fontWeight: 700, letterSpacing: '-0.01em' }}>{t.name}</h3>
    </Link>
  );
}

export function ProductRows() {
  return (
    <div className="space-y-6 md:space-y-8">
      {ROWS.map((row, r) => (
        <div key={r} className="marquee overflow-hidden">
          <div className={`marquee-track ${r === 1 ? 'marquee-reverse' : ''}`} style={{ ['--marquee-speed' as string]: '60s' }}>
            <div className="flex shrink-0">{row.map((t) => <Card key={t.key} t={t} />)}</div>
            <div className="flex shrink-0" aria-hidden="true">{row.map((t) => <Card key={t.key} t={t} copy />)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
