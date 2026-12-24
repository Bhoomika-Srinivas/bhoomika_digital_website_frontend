import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Rocket, Building2, Store, Megaphone, Tent, Boxes } from 'lucide-react';
import { WorkGallery, type WorkItem } from '@/components/brand/work-gallery';
import { PageHero } from '@/components/brand/page-hero';
import { TrustedStrip } from '@/components/brand/trusted-strip';
import { Eyebrow, Reveal, Stagger, StaggerItem, WordReveal } from '@/components/motion/motion';
import { ProductCard } from '@/components/products/product-card';
import { PRODUCTS } from '@/shared/data/products';
import { FEATURED } from '@/config/product-photos';

// ── Data ──────────────────────────────────────────────────────────────────────

const JOURNEYS = [
  { icon: Rocket,    color: '#3A7F8C', title: 'Launch my brand',     subtitle: 'First impressions, perfected.',      pic: '/business-stationery-cover.webp', items: ['Business cards', 'Letterheads', 'Bill books', 'Shop boards'],           to: '/category/business-stationery' },
  { icon: Building2, color: '#8E4A6A', title: 'Brand my office',     subtitle: 'Your space speaks volumes.',         pic: '/photos/36894415-wide.webp',      items: ['Glass films', 'Acrylic boards', 'Wall graphics', 'Reception signage'], to: '/category/corporate-branding' },
  { icon: Store,     color: '#A07A2E', title: 'Brand my store',      subtitle: 'Stop traffic. Start conversations.', pic: '/photos/32540338-wide.webp',      items: ['Glow boards', 'Retail graphics', 'Vinyl stickers', 'Window branding'], to: '/category/signage-glow' },
  { icon: Megaphone, color: '#3A7F8C', title: 'Run a campaign',      subtitle: 'Print that moves people.',           pic: '/photos/8527652-wide.webp',       items: ['Flyers', 'Brochures', 'Posters', 'Standees'],                          to: '/category/marketing-promotional' },
  { icon: Tent,      color: '#8E4A6A', title: 'Exhibit at an event', subtitle: 'Own the room.',                      pic: '/photos/40987442-wide.webp',      items: ['Backdrops', 'Canopies', 'Flags', 'Registration kits'],                 to: '/category/exhibition-event' },
  { icon: Boxes,     color: '#A07A2E', title: 'Order in bulk',       subtitle: 'Scale across locations.',            pic: '/photos/4440572-wide.webp',       items: ['Bulk orders', 'Multi-location rollouts', 'One point of contact'],      to: '/contact' },
];

// The portfolio: the shop's own pieces first, then clean photos of the kinds of work it does
type Piece = Omit<WorkItem, 'span'>;
// Grouped the way the shop works. Swap in the shop's own photos as they come.
const PORTFOLIO: Piece[] = [
  { src: '/hero-banner-full.webp',          title: 'Building banner',       tag: 'Our hoardings' },
  { src: '/photos/32540338-wide.webp',      title: 'Neon shop sign',        tag: 'Shops & showrooms' },
  { src: '/photos/40987442-wide.webp',      title: 'Exhibition stand',      tag: 'Corporate events' },
  { src: '/photos/19055067.webp',           title: 'Rally flags',           tag: 'Political & public events' },
  { src: '/work/on-the-press.webp',         title: 'On the press',          tag: 'Print' },
  { src: '/photos/6544553.webp',            title: 'Roadside hoarding',     tag: 'Our hoardings' },
  { src: '/work/vinyl-wallpapers.webp',     title: 'Vinyl wallpaper',       tag: 'Shops & showrooms' },
  { src: '/photos/3195786.webp',            title: 'Event canopies',        tag: 'Corporate events' },
  { src: '/photos/15645257.webp',           title: 'Street festival flags', tag: 'Political & public events' },
  { src: '/business-stationery-cover.webp', title: 'Stationery suite',      tag: 'Print' },
  { src: '/photos/36894415-wide.webp',      title: 'Reception branding',    tag: 'Shops & showrooms' },
  { src: '/photos/17979582.webp',           title: 'Arch gate',             tag: 'Political & public events' },
  { src: '/hero-building.webp',             title: 'Building wrap',         tag: 'Our hoardings' },
  { src: '/photos/11966629.webp',           title: 'Night glow sign',       tag: 'Shops & showrooms' },
  { src: '/photos/35273266.webp',           title: 'Route banners',         tag: 'Political & public events' },
  { src: '/photos/7551442.webp',            title: 'Team tees',             tag: 'Corporate events' },
  { src: '/photos/3801167-wide.webp',       title: 'Frosted glass film',    tag: 'Shops & showrooms' },
  { src: '/work/brochures.webp',            title: 'Brochures',             tag: 'Print' },
  { src: '/photos/8761297.webp',            title: 'ID cards',              tag: 'Corporate events' },
  { src: '/photos/4061549.webp',            title: 'Backlit sign',          tag: 'Shops & showrooms' },
  { src: '/photos/14867242.webp',           title: 'Menu cards',            tag: 'Print' },
  { src: '/work/certificates.webp',         title: 'Certificates',          tag: 'Corporate events' },
];
const FILTERS = ['All', 'Shops & showrooms', 'Corporate events', 'Political & public events', 'Our hoardings', 'Print'];

// Mixed tile sizes: the pattern repeats, and the grid fills gaps
const SPANS = [
  'col-span-2 aspect-[4/3] md:aspect-auto md:col-span-2 md:row-span-2',
  'aspect-square md:aspect-auto md:col-span-1',
  'aspect-square md:aspect-auto md:col-span-1 md:row-span-2',
  'aspect-square md:aspect-auto md:col-span-2',
  'aspect-square md:aspect-auto md:col-span-1',
  'aspect-square md:aspect-auto md:col-span-1',
  'col-span-2 aspect-[4/3] md:aspect-auto md:col-span-2',
  'aspect-square md:aspect-auto md:col-span-1',
];

function Portfolio() {
  const [filter, setFilter] = useState('All');
  const items = useMemo<WorkItem[]>(
    () => PORTFOLIO.filter((p) => filter === 'All' || p.tag === filter).map((p, i) => ({ ...p, span: SPANS[i % SPANS.length] })),
    [filter],
  );
  return (
    <section className="max-w-[1920px] mx-auto px-3 md:px-8 lg:px-10 pt-5 md:pt-8 pb-10 md:pb-14">
      <div className="px-2 md:px-0 mb-4 md:mb-6 flex gap-1.5 overflow-x-auto hide-scrollbar">
        {FILTERS.map((f) => (
          <button
            key={f} type="button" onClick={() => setFilter(f)}
            className={`shrink-0 h-9 px-3.5 text-[13px] font-medium border transition-colors ${filter === f ? 'bg-[#0D0C14] text-white border-[#0D0C14]' : 'bg-white text-[#3D3A4C] border-[#DCD8D0] hover:border-[#0D0C14]'}`}
          >
            {f}
          </button>
        ))}
      </div>
      <WorkGallery key={filter} items={items} rowHeight="md:auto-rows-[190px] xl:auto-rows-[220px]" />
    </section>
  );
}


// Every product we have a real picture of
const PIECES = FEATURED.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter((p): p is (typeof PRODUCTS)[number] => Boolean(p)).slice(0, 12);

// ── Page ──────────────────────────────────────────────────────────────────────

export default function SolutionsPage() {
  return (
    <div style={{ background: '#F5F3EE' }}>
      <PageHero
        eyebrow="Portfolio & solutions"
        image="/in-motion-poster.webp"
        title={["Work we're", '[proud] [of.]']}
        intro="Shops, showrooms, corporate and public events, and our own hoardings across Davanagere."
        accent="#5FA9C4"
      />

      <Portfolio />
      <TrustedStrip />

      {/* ── Pieces we print ── */}
      <section className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-4 md:pt-6">
        <div className="mb-6 md:mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <Reveal><Eyebrow>Up close</Eyebrow></Reveal>
            <h2 className="font-display mt-4 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
              Pieces we <span className="font-accent" style={{ color: '#B23A6E' }}>print.</span>
            </h2>
          </div>
          <Link to="/products" className="btn btn-ghost self-start md:self-auto">All products <ArrowRight size={16} /></Link>
        </div>
        <Stagger className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-4 md:gap-x-5 gap-y-8">
          {PIECES.map((p) => (
            <StaggerItem key={p.id}><ProductCard product={p} /></StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ── Journeys ── */}
      <section id="journeys" className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-12 md:py-16 scroll-mt-24">
        <div className="mb-6 md:mb-8">
          <Reveal><Eyebrow>What's your goal?</Eyebrow></Reveal>
          <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Choose your', '[path.]']} accent="#B23A6E" />
          </h2>
        </div>

        <Stagger className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 md:gap-4">
          {JOURNEYS.map((j) => {
            const Icon = j.icon;
            return (
              <StaggerItem key={j.title}>
                <Link to={j.to} className="group relative flex flex-col h-full bg-white text-[#0D0C14] border border-[#E2DED6] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-24px_rgba(13,12,20,0.45)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={j.pic} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]" />
                    <span className="absolute left-2.5 top-2.5 grid place-items-center w-8 h-8 bg-white/85 backdrop-blur" style={{ color: j.color }}>
                      <Icon size={16} />
                    </span>
                  </div>
                  <span className="h-[3px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" style={{ background: j.color }} />
                  <div className="flex flex-col flex-1 p-3 md:p-4">
                    <h3 className="font-display text-[15px] md:text-[17px]" style={{ fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.05 }}>{j.title}</h3>
                    <p className="mt-1 text-[12.5px] text-[#5E5B6E]">{j.subtitle}</p>
                    <p className="mt-2 text-[12px] leading-snug text-[#6B6880] flex-1">{j.items.join(' · ')}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold">
                      Explore <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

    </div>
  );
}
