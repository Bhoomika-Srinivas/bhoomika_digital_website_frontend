import { Link } from 'react-router-dom';
import { PRODUCTS } from '@/shared/data/products';
import { FEATURED, PRODUCT_PHOTOS } from '@/config/product-photos';
import { CATEGORY_VISUALS } from '@/config/category-visuals';
import type { Product } from '@/types';

// Two rows of product cards that keep moving, one to the left and one to the
// right. Hovering a row pauses it so a card can be picked.

const PICTURED = FEATURED.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter((p): p is Product => Boolean(p));
const HALF = Math.ceil(PICTURED.length / 2);
const ROWS = [PICTURED.slice(0, HALF), PICTURED.slice(HALF)];

function Card({ p, copy = false }: { p: Product; copy?: boolean }) {
  return (
    <Link to={`/category/${p.categorySlug}/${p.slug}`} tabIndex={copy ? -1 : undefined} className="group block shrink-0 w-[180px] md:w-[240px] mr-3 md:mr-5">
      <div className="aspect-square overflow-hidden bg-white" style={{ border: '1px solid #E2DED6' }}>
        <img src={PRODUCT_PHOTOS[p.slug]} alt={p.name} loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
      </div>
      <p className="mt-3 text-[11px] font-medium tracking-[0.14em] uppercase text-[#6B6880]">{CATEGORY_VISUALS[p.categorySlug].short}</p>
      <h3 className="font-display mt-1 text-[15px] md:text-[17px] text-[#0D0C14] leading-tight" style={{ fontWeight: 700, letterSpacing: '-0.01em' }}>{p.name}</h3>
    </Link>
  );
}

export function ProductRows() {
  return (
    <div className="space-y-6 md:space-y-8">
      {ROWS.map((row, r) => (
        <div key={r} className="marquee overflow-hidden">
          <div className={`marquee-track ${r === 1 ? 'marquee-reverse' : ''}`} style={{ ['--marquee-speed' as string]: '60s' }}>
            <div className="flex shrink-0">{row.map((p) => <Card key={p.id} p={p} />)}</div>
            <div className="flex shrink-0" aria-hidden="true">{row.map((p) => <Card key={p.id} p={p} copy />)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
