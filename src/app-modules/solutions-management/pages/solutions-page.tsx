import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Rocket, Building2, Store, Megaphone, Tent, Boxes } from 'lucide-react';
import { WorkGallery, WORK, type WorkItem } from '@/components/brand/work-gallery';
import { PageHero } from '@/components/brand/page-hero';
import { Eyebrow, Reveal, Stagger, StaggerItem, WordReveal } from '@/components/motion/motion';
import { ProductCard } from '@/components/products/product-card';
import { PRODUCTS } from '@/shared/data/products';
import { PRODUCT_PHOTOS } from '@/config/product-photos';

// ── Data ──────────────────────────────────────────────────────────────────────

const JOURNEYS = [
  { icon: Rocket,    color: '#4CC3F0', title: 'Launch my brand',        subtitle: 'First impressions, perfected.',       items: ['Business cards', 'Letterheads', 'Bill books', 'Shop boards'],                 to: '/category/business-stationery' },
  { icon: Building2, color: '#D4007E', title: 'Brand my office',        subtitle: 'Your space speaks volumes.',          items: ['Glass films', 'Acrylic boards', 'Wall graphics', 'Reception signage'],       to: '/category/corporate-branding' },
  { icon: Store,     color: '#F4D64A', title: 'Brand my store',         subtitle: 'Stop traffic. Start conversations.',  items: ['Glow boards', 'Retail graphics', 'Vinyl stickers', 'Window branding'],       to: '/category/signage-glow' },
  { icon: Megaphone, color: '#4CC3F0', title: 'Run a campaign',         subtitle: 'Print that moves people.',            items: ['Flyers', 'Brochures', 'Posters', 'Standees'],                                to: '/category/marketing-promotional' },
  { icon: Tent,      color: '#D4007E', title: 'Exhibit at an event',    subtitle: 'Own the room.',                       items: ['Backdrops', 'Canopies', 'Flags', 'Registration kits'],                      to: '/category/exhibition-event' },
  { icon: Boxes,     color: '#F4D64A', title: 'Order in bulk',          subtitle: 'Scale your brand across locations.',  items: ['Bulk orders', 'Multi-location rollouts', 'One point of contact'],           to: '/contact' },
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
const PIECES = PRODUCTS.filter((p) => PRODUCT_PHOTOS[p.slug]);

// ── Page ──────────────────────────────────────────────────────────────────────

export default function SolutionsPage() {
  return (
    <div style={{ background: '#F5F3EE' }}>
      <PageHero
        eyebrow="Portfolio & solutions"
        title={["Work we're", '[proud] [of.]']}
        intro="Our work, and what we can print for your launch, office, store, campaign or event."
        accent="#4CC3F0"
        actions={
          <>
            <a href="#journeys" className="btn btn-primary">Find your solution <ArrowDown size={16} /></a>
            <Link to="/contact" className="btn btn-ghost-dark">Get a quote <ArrowRight size={16} /></Link>
          </>
        }
      />

      {/* ── The work, big ── */}
      <section className="relative text-white pt-4 md:pt-8 pb-20 md:pb-28" style={{ background: '#0D0C14' }}>
        <div className="max-w-[1320px] mx-auto px-3 md:px-12">
          <div className="px-2 md:px-0 mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(30px, 3.8vw, 56px)', lineHeight: 0.92, letterSpacing: '-0.045em' }}>
              <WordReveal inView lines={['Straight off', 'our [press.]']} accent="#F4D64A" />
            </h2>
            <Reveal delay={0.2}><p className="text-white/55 text-[15px] max-w-xs">Tap any piece to see it full size.</p></Reveal>
          </div>
          <WorkGallery items={GALLERY} rowHeight="md:auto-rows-[340px]" />
        </div>
      </section>

      {/* ── Pieces we print ── */}
      <section className="max-w-[1320px] mx-auto px-5 md:px-12 pt-16 md:pt-24">
        <div className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <Reveal><Eyebrow>Up close</Eyebrow></Reveal>
            <h2 className="font-display mt-4 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(28px, 3.4vw, 48px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
              Pieces we <span className="font-accent" style={{ color: '#D4007E' }}>print.</span>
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
      <section id="journeys" className="max-w-[1320px] mx-auto px-5 md:px-12 py-20 md:py-28 scroll-mt-24">
        <div className="mb-12 md:mb-16">
          <Reveal><Eyebrow>What's your goal?</Eyebrow></Reveal>
          <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(30px, 3.6vw, 52px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Choose your', '[path.]']} accent="#D4007E" />
          </h2>
        </div>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {JOURNEYS.map((j) => {
            const Icon = j.icon;
            return (
              <StaggerItem key={j.title}>
                <Link to={j.to} className="group lift relative flex flex-col h-full p-7 md:p-8 rounded-[24px] overflow-hidden text-white" style={{ background: '#0D0C14' }}>
                  {/* Colour floods up from the bottom on hover */}
                  <span className="absolute inset-0 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ background: j.color }} />
                  <div className="relative flex items-start justify-between">
                    <span className="grid place-items-center w-12 h-12 rounded-xl transition-colors duration-500 group-hover:bg-[#0D0C14]" style={{ background: 'rgba(255,255,255,0.08)', color: j.color }}>
                      <Icon size={22} />
                    </span>
                  </div>
                  <h3 className={`relative font-display mt-10 text-[26px] transition-colors duration-500 ${j.color === '#F4D64A' ? 'group-hover:text-[#0D0C14]' : ''}`} style={{ fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1 }}>{j.title}</h3>
                  <p className={`relative mt-2 text-[14px] text-white/55 transition-colors duration-500 ${j.color === '#F4D64A' ? 'group-hover:text-[#0D0C14]/70' : 'group-hover:text-white/85'}`}>{j.subtitle}</p>
                  <ul className="relative mt-6 flex flex-wrap gap-1.5 flex-1 content-start">
                    {j.items.map((item) => (
                      <li key={item} className={`text-[12px] font-semibold px-3 py-1.5 rounded-full border border-white/15 text-white/80 transition-colors duration-500 ${j.color === '#F4D64A' ? 'group-hover:border-[#0D0C14]/25 group-hover:text-[#0D0C14]' : 'group-hover:border-white/40'}`}>{item}</li>
                    ))}
                  </ul>
                  <span className={`relative mt-8 inline-flex items-center gap-2 text-[14px] font-semibold ${j.color === '#F4D64A' ? 'group-hover:text-[#0D0C14]' : ''}`}>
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
