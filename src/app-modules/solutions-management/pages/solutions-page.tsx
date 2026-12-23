import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BrandPicker } from '@/components/brand/brand-picker';
import { QuoteBand } from '@/components/brand/quote-band';
import { ProductMockup } from '@/components/mockups/product-mockup';
import { cn } from '@/lib/utils';

interface Kit {
  id: string;
  title: string;
  line: string;
  ground: string;
  on: string;
  /** Label, mockup slug, link. */
  items: [string, string, string][];
}

const KITS: Kit[] = [
  {
    id: 'launch', title: 'Launch my brand', line: 'First impressions, perfected.', ground: '#dca87c', on: '#2a1710',
    items: [
      ['Business cards', 'business-cards', '/contact'],
      ['Letterheads', 'letterheads', '/category/business-stationery/letterheads'],
      ['Bill books', 'bill-books', '/category/business-stationery/bill-books'],
      ['Shop boards', 'shop-boards-flex', '/category/signage-glow/shop-boards-flex'],
    ],
  },
  {
    id: 'office', title: 'Brand my office', line: 'Your space speaks volumes.', ground: '#a9c0b8', on: '#2a1710',
    items: [
      ['Glass films', 'frosted-glass-film', '/category/glass-film/frosted-glass-film'],
      ['Name boards', 'acrylic-name-boards', '/category/corporate-branding/acrylic-name-boards'],
      ['Wall graphics', 'vinyl-wallpapers', '/category/corporate-branding/vinyl-wallpapers'],
      ['ID cards', 'id-cards', '/category/business-stationery/id-cards'],
    ],
  },
  {
    id: 'store', title: 'Brand my store', line: 'Stop traffic. Start conversations.', ground: '#3d1a11', on: '#ffffff',
    items: [
      ['Glow boards', 'backlit-glow-sign', '/category/signage-glow/backlit-glow-sign'],
      ['LED letters', '3d-led-acrylic', '/category/signage-glow/3d-led-acrylic'],
      ['Window branding', 'one-way-vision-film', '/category/glass-film/one-way-vision-film'],
      ['Vinyl stickers', 'decals', '/category/corporate-branding/decals'],
    ],
  },
  {
    id: 'campaign', title: 'Run a campaign', line: 'Print that moves people.', ground: '#ef6a5b', on: '#2a1710',
    items: [
      ['Flyers', 'flyers-pamphlets', '/category/marketing-promotional/flyers-pamphlets'],
      ['Brochures', 'brochures-catalogues', '/category/marketing-promotional/brochures-catalogues'],
      ['Posters', 'posters', '/category/marketing-promotional/posters'],
      ['Standees', 'sunboard-standees', '/category/exhibition-event/sunboard-standees'],
    ],
  },
  {
    id: 'event', title: 'Exhibit at an event', line: 'Command any event space.', ground: '#4a7d72', on: '#ffffff',
    items: [
      ['Backdrops', 'exhibition-backdrops', '/category/exhibition-event/exhibition-backdrops'],
      ['Canopies', 'canopies-tents', '/category/exhibition-event/canopies-tents'],
      ['Flags', 'promotional-flag', '/category/exhibition-event/promotional-flag'],
      ['Promo tables', 'promo-tables', '/category/exhibition-event/promo-tables'],
    ],
  },
  {
    id: 'team', title: 'Dress my team', line: 'Your brand, off the page.', ground: '#efcfa9', on: '#2a1710',
    items: [
      ['Polo T-shirts', 'polo-tshirts', '/category/apparel-accessories/polo-tshirts'],
      ['Round neck', 'round-neck-tshirts', '/category/apparel-accessories/round-neck-tshirts'],
      ['Caps', 'promotional-caps', '/category/apparel-accessories/promotional-caps'],
      ['Umbrellas', 'golf-umbrellas', '/category/apparel-accessories/golf-umbrellas'],
    ],
  },
];

export default function SolutionsPage() {
  return (
    <div>
      <header className="wrap grid gap-10 pb-14 pt-14 md:pt-20 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
        <div>
          <h1 className="display-xl">Start with what you’re doing.</h1>
          <p className="mt-6 max-w-[50ch] text-[18px] leading-relaxed text-on-surface-variant md:text-[20px]">
            Launching a startup, branding an office, running a campaign or setting up an exhibition: here is what each one usually needs.
          </p>
        </div>
        <BrandPicker large />
      </header>

      {KITS.map((kit, i) => {
        const flip = i % 2 === 1;
        return (
          <section key={kit.id} id={kit.id} style={{ background: kit.ground, color: kit.on }}>
            <div className={cn('grid items-stretch', flip ? 'lg:grid-cols-[1.35fr_1fr]' : 'lg:grid-cols-[1fr_1.35fr]')}>
              <div className={cn('flex flex-col justify-center px-[clamp(20px,4.5vw,64px)] pb-2 pt-14 lg:py-16', flip ? 'lg:order-2' : 'lg:pl-[max(64px,calc((100vw-1360px)/2+64px))]')}>
                <h2 className="display-lg">{kit.title}</h2>
                <p className="mt-3 text-[18px] md:text-[20px]">{kit.line}</p>
                <ul className="mt-7 hidden lg:block">
                  {kit.items.map(([label, slug, to]) => (
                    <li key={slug}>
                      <Link to={to} className="group inline-flex min-h-11 items-center gap-2 text-[17px] font-semibold underline-offset-4 hover:underline">
                        {label} <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 pb-10 lg:py-6">
                {kit.items.map(([label, slug, to]) => (
                  <Link key={slug} to={to} className="group block px-3 py-2 text-center">
                    <ProductMockup slug={slug} label={`Drawn sample: ${label}`} className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] lg:mx-auto lg:max-w-[360px]" />
                    <span className="text-[15px] font-semibold lg:hidden">{label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="wrap grid gap-6 py-16 md:grid-cols-[1.4fr_1fr] md:items-center md:py-20">
        <div>
          <h2 className="display-lg">Ordering for many locations?</h2>
          <p className="mt-4 max-w-[50ch] text-[18px] leading-relaxed text-on-surface-variant">
            Bulk orders and multi-location rollouts get a custom quotation and one account manager to talk to.
          </p>
        </div>
        <Link to="/contact" className="btn btn-red justify-self-start md:justify-self-end">Request a bulk quote</Link>
      </section>

      <QuoteBand title="Not sure where to start?" />
    </div>
  );
}
