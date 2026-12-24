import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Rocket, Building2, Store, Megaphone, Tent, Boxes } from 'lucide-react';
import { WorkGallery, type WorkItem } from '@/components/brand/work-gallery';
import { PageHero } from '@/components/brand/page-hero';
import { TrustedStrip } from '@/components/brand/trusted-strip';
import { Stagger, StaggerItem, WordReveal } from '@/components/motion/motion';
import { PRODUCTS } from '@/shared/data/products';
import { FEATURED, photoFor } from '@/config/product-photos';
import { motion } from 'motion/react';

// ── Data ──────────────────────────────────────────────────────────────────────

const JOURNEYS = [
  { icon: Rocket,    color: '#2E3347', title: 'Launch my brand',     subtitle: 'First impressions, perfected.',      pic: '/business-stationery-cover.webp', items: ['Business cards', 'Letterheads', 'Bill books', 'Shop boards'],           to: '/category/business-stationery' },
  { icon: Building2, color: '#2E3347', title: 'Brand my office',     subtitle: 'Your space speaks volumes.',         pic: '/photos/36894415-wide.webp',      items: ['Glass films', 'Acrylic boards', 'Wall graphics', 'Reception signage'], to: '/category/corporate-branding' },
  { icon: Store,     color: '#2E3347', title: 'Brand my store',      subtitle: 'Stop traffic. Start conversations.', pic: '/photos/32540338-wide.webp',      items: ['Glow boards', 'Retail graphics', 'Vinyl stickers', 'Window branding'], to: '/category/signage-glow' },
  { icon: Megaphone, color: '#2E3347', title: 'Run a campaign',      subtitle: 'Print that moves people.',           pic: '/photos/8527652-wide.webp',       items: ['Flyers', 'Brochures', 'Posters', 'Standees'],                          to: '/category/marketing-promotional' },
  { icon: Tent,      color: '#2E3347', title: 'Exhibit at an event', subtitle: 'Own the room.',                      pic: '/photos/40987442-wide.webp',      items: ['Backdrops', 'Canopies', 'Flags', 'Registration kits'],                 to: '/category/exhibition-event' },
  { icon: Boxes,     color: '#2E3347', title: 'Order in bulk',       subtitle: 'Scale across locations.',            pic: '/photos/4440572-wide.webp',       items: ['Bulk orders', 'Multi-location rollouts', 'One point of contact'],      to: '/contact' },
];

// The portfolio: the shop's own pieces first, then clean photos of the kinds of work it does
type Piece = Omit<WorkItem, 'span'>;
// Grouped the way the shop works. Swap in the shop's own photos as they come.
const PORTFOLIO: Piece[] = [
  { src: '/hero-banner-full.webp',          title: 'Building banner',       tag: 'Our hoardings' },
  { src: '/photos/32540338-wide.webp',      title: 'Neon shop sign',        tag: 'Shops & showrooms' },
  { src: '/photos/40987442-wide.webp',      title: 'Exhibition stand',      tag: 'Corporate events' },
  { src: '/photos/12106025.webp',           title: 'Rally flags',           tag: 'Political & public events' },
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
        accent="#C9C3E6"
      />

      <Portfolio />
      <TrustedStrip />

      {/* ── Up close: a sliding row of big product photos ── */}
      <section className="pt-8 md:pt-12 pb-2">
        <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 mb-4 md:mb-6 flex flex-row items-end justify-between gap-4">
          <h2 className="font-display text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
            Pieces we <span className="font-accent" style={{ color: '#8E4A6A' }}>print.</span>
          </h2>
          <Link to="/products" className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] md:text-[14px] font-semibold text-[#0D0C14] underline underline-offset-4 decoration-[#0D0C14]/25 hover:decoration-[#0D0C14]">All products <ArrowRight size={14} /></Link>
        </div>
        <div className="overflow-x-auto snap-x snap-mandatory no-scrollbar">
          <ul className="flex gap-2.5 md:gap-3 px-5 md:px-8 lg:px-10 pb-2 w-max">
            {PIECES.map((p, i) => {
              const pic = p.image ?? photoFor(p.slug);
              return (
                <motion.li
                  key={p.id}
                  className={`snap-start shrink-0 ${i % 3 === 0 ? 'w-[64vw] md:w-[30vw] xl:w-[24vw]' : 'w-[44vw] md:w-[20vw] xl:w-[16vw]'}`}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: (i % 5) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link to={`/category/${p.categorySlug}/${p.slug}`} className="group relative block aspect-[3/4] overflow-hidden bg-[#ECE8E0]">
                    {pic && <img src={pic} alt={p.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover ken-burns" style={{ animationDelay: `${i * -2.5}s` }} />}
                    <span className="absolute inset-0" style={{ background: 'linear-gradient(0deg, rgba(13,12,20,0.8) 0%, rgba(13,12,20,0) 45%)' }} />
                    <span className="absolute left-2.5 right-2.5 bottom-2.5 md:left-3.5 md:bottom-3.5 flex items-end justify-between gap-2 text-white">
                      <span className="font-display text-[13px] md:text-[16px] leading-tight" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{p.name}</span>
                      <ArrowUpRight size={15} className="shrink-0 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Journeys: photo tiles with the goal written on them ── */}
      <section id="journeys" className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-10 md:py-14 scroll-mt-24">
        <h2 className="font-display mb-4 md:mb-6 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
          <WordReveal inView lines={['Choose your', '[path.]']} accent="#8E4A6A" />
        </h2>
        <Stagger className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5 md:gap-3">
          {JOURNEYS.map((j) => {
            const Icon = j.icon;
            return (
              <StaggerItem key={j.title}>
                <Link to={j.to} className="group relative block aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-[#2E3347] text-white">
                  <img src={j.pic} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]" />
                  <span className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-90" style={{ background: 'linear-gradient(0deg, rgba(13,12,20,0.92) 0%, rgba(13,12,20,0.45) 45%, rgba(13,12,20,0.1) 75%)' }} />
                  <span className="absolute left-2.5 top-2.5 grid place-items-center w-8 h-8 bg-white/15 backdrop-blur-md"><Icon size={15} /></span>
                  <span className="absolute left-3 right-3 bottom-3 md:left-4 md:right-4 md:bottom-4">
                    <span className="block h-[2px] w-6 bg-white/80 transition-[width] duration-500 group-hover:w-16" />
                    <span className="block mt-2 font-display text-[15px] md:text-[18px] leading-tight" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{j.title}</span>
                    <span className="block mt-1 text-[11.5px] md:text-[12.5px] leading-snug text-white/70">{j.items.slice(0, 3).join(' · ')}</span>
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

    </div>
  );
}
