import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Rocket, Building2, Store, Megaphone, Tent, Boxes } from 'lucide-react';
import { WorkGallery, WORK, type WorkItem } from '@/components/brand/work-gallery';
import { PageHero } from '@/components/brand/page-hero';
import { Eyebrow, Reveal, Stagger, StaggerItem, WordReveal } from '@/components/motion/motion';
import { ProductCard } from '@/components/products/product-card';
import { Ticker } from '@/components/brand/ticker';
import { PRODUCTS } from '@/shared/data/products';
import { FEATURED } from '@/config/product-photos';

// ── Data ──────────────────────────────────────────────────────────────────────

const JOURNEYS = [
  { icon: Rocket,    color: '#5FA9C4', title: 'Launch my brand',        subtitle: 'First impressions, perfected.',       items: ['Business cards', 'Letterheads', 'Bill books', 'Shop boards'],                 to: '/category/business-stationery' },
  { icon: Building2, color: '#B23A6E', title: 'Brand my office',        subtitle: 'Your space speaks volumes.',          items: ['Glass films', 'Acrylic boards', 'Wall graphics', 'Reception signage'],       to: '/category/corporate-branding' },
  { icon: Store,     color: '#D8B85C', title: 'Brand my store',         subtitle: 'Stop traffic. Start conversations.',  items: ['Glow boards', 'Retail graphics', 'Vinyl stickers', 'Window branding'],       to: '/category/signage-glow' },
  { icon: Megaphone, color: '#5FA9C4', title: 'Run a campaign',         subtitle: 'Print that moves people.',            items: ['Flyers', 'Brochures', 'Posters', 'Standees'],                                to: '/category/marketing-promotional' },
  { icon: Tent,      color: '#B23A6E', title: 'Exhibit at an event',    subtitle: 'Own the room.',                       items: ['Backdrops', 'Canopies', 'Flags', 'Registration kits'],                      to: '/category/exhibition-event' },
  { icon: Boxes,     color: '#D8B85C', title: 'Order in bulk',          subtitle: 'Scale your brand across locations.',  items: ['Bulk orders', 'Multi-location rollouts', 'One point of contact'],           to: '/contact' },
];

// Same pieces as the home page, arranged as a bigger gallery
const GALLERY: WorkItem[] = [
  { ...WORK[3], span: 'col-span-2 aspect-[4/5] md:aspect-auto md:col-span-5 md:row-span-2' },
  { ...WORK[0], span: 'col-span-2 aspect-[4/3] md:aspect-auto md:col-span-7' },
  { ...WORK[1], span: 'aspect-square md:aspect-auto md:col-span-4' },
  { ...WORK[2], span: 'aspect-square md:aspect-auto md:col-span-3' },
  { ...WORK[4], span: 'aspect-square md:aspect-auto md:col-span-6' },
  { ...WORK[5], span: 'aspect-square md:aspect-auto md:col-span-6' },
];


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
        intro="Our work, and what we can print for your launch, office, store, campaign or event."
        accent="#5FA9C4"
      />

      {/* ── The work, big ── */}
      <section className="relative pt-8 md:pt-12 pb-4 md:pb-6" style={{ background: '#F5F3EE' }}>
        <div className="max-w-[1320px] mx-auto px-3 md:px-12">
          <WorkGallery items={GALLERY} rowHeight="md:auto-rows-[340px]" />
        </div>
      </section>

      <Ticker />

      {/* ── Pieces we print ── */}
      <section className="max-w-[1320px] mx-auto px-5 md:px-12 pt-12 md:pt-24">
        <div className="mb-7 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <Reveal><Eyebrow>Up close</Eyebrow></Reveal>
            <h2 className="font-display mt-4 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(24px, 3.4vw, 48px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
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
      <section id="journeys" className="max-w-[1320px] mx-auto px-5 md:px-12 py-12 md:py-28 scroll-mt-24">
        <div className="mb-8 md:mb-16">
          <Reveal><Eyebrow>What's your goal?</Eyebrow></Reveal>
          <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(23px, 3.6vw, 52px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Choose your', '[path.]']} accent="#B23A6E" />
          </h2>
        </div>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {JOURNEYS.map((j) => {
            const Icon = j.icon;
            return (
              <StaggerItem key={j.title}>
                <Link to={j.to} className="group lift relative flex flex-col h-full p-7 md:p-8 bg-white text-[#0D0C14]" style={{ border: '1px solid #E2DED6' }}>
                  <span className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ background: j.color }} />
                  <span className="grid place-items-center w-12 h-12" style={{ background: '#F2EFE9', color: j.color }}>
                    <Icon size={22} />
                  </span>
                  <h3 className="font-display mt-8 text-[24px]" style={{ fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1 }}>{j.title}</h3>
                  <p className="mt-2 text-[14px] text-[#5E5B6E]">{j.subtitle}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5 flex-1 content-start">
                    {j.items.map((item) => (
                      <li key={item} className="text-[12px] font-semibold px-3 py-1.5 border border-[#E2DED6] text-[#3D3A4C]">{item}</li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 text-[14px] font-semibold">
                    Explore <ArrowUpRight size={17} className="transition-transform duration-500 group-hover:rotate-45" />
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
