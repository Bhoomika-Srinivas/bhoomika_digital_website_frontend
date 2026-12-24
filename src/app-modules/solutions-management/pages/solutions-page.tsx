import { useMemo, useState } from 'react';
import { WorkGallery, type WorkItem } from '@/components/brand/work-gallery';
import { PageHero } from '@/components/brand/page-hero';
import { BrandsStrip } from '@/components/brand/brands-strip';

// ── Data ──────────────────────────────────────────────────────────────────────


// The portfolio: the shop's own pieces first, then clean photos of the kinds of work it does
type Piece = Omit<WorkItem, 'span'>;
// Grouped the way the shop works. Swap in the shop's own photos as they come.
const PORTFOLIO: Piece[] = [
  // The shop's own work first
  { src: '/work/roadside-hoardings.webp',   title: 'Roadside hoardings',    tag: 'Our hoardings' },
  { src: '/work/bsc-flex.webp',             title: 'BS Channabasappa flex prints', tag: 'Shops & showrooms' },
  { src: '/work/lit-letters.webp',          title: 'Lit letter sign',       tag: 'Shops & showrooms' },
  { src: '/hero-banner-full.webp',          title: 'Building banner',       tag: 'Our hoardings' },
  { src: '/photos/32540338-wide.webp',      title: 'Neon shop sign',        tag: 'Shops & showrooms' },
  { src: '/photos/40987442-wide.webp',      title: 'Exhibition stand',      tag: 'Corporate events' },
  { src: '/photos/12106025.webp',           title: 'Rally flags',           tag: 'Political & public events' },
  { src: '/work/on-the-press.webp',         title: 'On the press',          tag: 'Print' },
  { src: '/work/vinyl-wallpapers.webp',     title: 'Vinyl wallpaper',       tag: 'Shops & showrooms' },
  { src: '/photos/3195786.webp',            title: 'Event canopies',        tag: 'Corporate events' },
  { src: '/photos/15645257.webp',           title: 'Street festival flags', tag: 'Political & public events' },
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

// ── Page ──────────────────────────────────────────────────────────────────────

export default function SolutionsPage() {
  return (
    <div style={{ background: '#F5F3EE' }}>
      <PageHero
        eyebrow="Portfolio & solutions"
        image="/in-motion-poster.webp"
        title={["Work we're", '[proud] [of.]']}
        intro="Shops, showrooms, corporate and public events, and our own hoardings across Davanagere."
        accent="#FFFFFF"
      />

      <Portfolio />
      <BrandsStrip />
    </div>
  );
}
