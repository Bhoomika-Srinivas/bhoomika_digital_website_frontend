import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Rocket, Building2, Store, Megaphone, Tent, Boxes } from 'lucide-react';
import InMotionVideo from '@/components/shared/in-motion-video';
import { PageHero } from '@/components/brand/page-hero';
import { Eyebrow, Marquee, Parallax, Reveal, Stagger, StaggerItem, WordReveal } from '@/components/motion/motion';

// ── Data ──────────────────────────────────────────────────────────────────────

const JOURNEYS = [
  { icon: Rocket,    color: '#4CC3F0', title: 'Launch my brand',        subtitle: 'First impressions, perfected.',       items: ['Business cards', 'Letterheads', 'Bill books', 'Shop boards'],                 to: '/category/business-stationery' },
  { icon: Building2, color: '#D4007E', title: 'Brand my office',        subtitle: 'Your space speaks volumes.',          items: ['Glass films', 'Acrylic boards', 'Wall graphics', 'Reception signage'],       to: '/category/corporate-branding' },
  { icon: Store,     color: '#F4D64A', title: 'Brand my store',         subtitle: 'Stop traffic. Start conversations.',  items: ['Glow boards', 'Retail graphics', 'Vinyl stickers', 'Window branding'],       to: '/category/signage-glow' },
  { icon: Megaphone, color: '#4CC3F0', title: 'Run a campaign',         subtitle: 'Print that moves people.',            items: ['Flyers', 'Brochures', 'Posters', 'Standees'],                                to: '/category/marketing-promotional' },
  { icon: Tent,      color: '#D4007E', title: 'Exhibit at an event',    subtitle: 'Own the room.',                       items: ['Backdrops', 'Canopies', 'Flags', 'Registration kits'],                      to: '/category/exhibition-event' },
  { icon: Boxes,     color: '#F4D64A', title: 'Order in bulk',          subtitle: 'Scale your brand across locations.',  items: ['Bulk orders', 'Multi-location rollouts', 'One point of contact'],           to: '/contact' },
];

const GALLERY = [
  { src: '/hero-banner-full.webp',             label: 'Building banner' },
  { src: '/business-stationery-cover.webp',    label: 'Stationery suite' },
  { src: '/certificates-awards-cover.webp',    label: 'Certificates & awards' },
  { src: '/in-motion-poster.webp',             label: 'On the press' },
  { src: '/marketing-promotional-cover.webp',  label: 'Campaign print' },
  { src: '/corporate-branding-cover.webp',     label: 'Office branding' },
];


// ── Page ──────────────────────────────────────────────────────────────────────

export default function SolutionsPage() {
  return (
    <div style={{ background: '#F5F3EE' }}>
      <PageHero
        eyebrow="Portfolio & solutions"
        title={['Print for every', 'stage of [growth.]']}
        intro="Launching a startup, branding an office, running a campaign or setting up an exhibition: we print the whole kit."
        accent="#4CC3F0"
        actions={
          <>
            <a href="#journeys" className="btn btn-primary">Find your solution <ArrowDown size={16} /></a>
            <Link to="/contact" className="btn btn-ghost-dark">Get a quote <ArrowRight size={16} /></Link>
          </>
        }
      />

      {/* ── Journeys ── */}
      <section id="journeys" className="max-w-[1320px] mx-auto px-5 md:px-12 py-20 md:py-28 scroll-mt-24">
        <div className="mb-12 md:mb-16">
          <Reveal><Eyebrow>What's your goal?</Eyebrow></Reveal>
          <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 600, fontSize: 'clamp(38px, 6vw, 84px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Choose your', '[path.]']} accent="#D4007E" />
          </h2>
        </div>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {JOURNEYS.map((j, i) => {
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
                    <span className="font-display text-white/20 group-hover:text-[#0D0C14]/40 transition-colors duration-500" style={{ fontWeight: 600, fontSize: 40, lineHeight: 1 }}>0{i + 1}</span>
                  </div>
                  <h3 className={`relative font-display mt-10 text-[26px] transition-colors duration-500 ${j.color === '#F4D64A' ? 'group-hover:text-[#0D0C14]' : ''}`} style={{ fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1 }}>{j.title}</h3>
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

      {/* ── See it in print: drifting photo strip ── */}
      <section className="relative overflow-hidden py-20 md:py-28 text-white" style={{ background: '#0D0C14' }}>
        <div className="max-w-[1320px] mx-auto px-5 md:px-12 mb-12">
          <Reveal><Eyebrow dark>Our work</Eyebrow></Reveal>
          <h2 className="font-display mt-5" style={{ fontWeight: 600, fontSize: 'clamp(38px, 6vw, 84px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['See it in', '[print.]']} accent="#F4D64A" />
          </h2>
        </div>
        <Marquee speed={60}>
          {GALLERY.map((g, i) => (
            <figure key={g.src} className="relative shrink-0 mr-4 md:mr-6 w-[72vw] sm:w-[46vw] md:w-[420px] aspect-[4/3] rounded-[22px] overflow-hidden bg-white"
              style={{ rotate: i % 2 ? '1.5deg' : '-1.5deg' }}>
              <img src={g.src} alt="" loading="lazy" className="w-full h-full object-cover" />
              <figcaption className="absolute left-3 bottom-3 text-[12px] font-semibold px-3 py-1.5 rounded-full bg-[#0D0C14]/80 text-white backdrop-blur">{g.label}</figcaption>
            </figure>
          ))}
        </Marquee>
      </section>

      {/* ── Watch the craft ── */}
      <section className="max-w-[1320px] mx-auto px-5 md:px-12 py-20 md:py-28">
        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-14 items-center">
          <div>
            <Reveal><Eyebrow>In motion</Eyebrow></Reveal>
            <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 600, fontSize: 'clamp(38px, 5vw, 72px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['Watch the', '[craft.]']} accent="#2D24B5" />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 text-[16px] leading-relaxed text-[#5E5B6E] max-w-md">Every job runs through our own machines, so we control the colour, the finish and the timing.</p>
            </Reveal>
          </div>
          <Parallax offset={40}>
            <div className="relative aspect-video rounded-[24px] overflow-hidden shadow-[0_40px_80px_-40px_rgba(13,12,20,0.6)]">
              <InMotionVideo src="/in-motion.mp4" poster="/in-motion-poster.webp" className="absolute inset-0 w-full h-full object-cover" />
              <span className="absolute left-4 bottom-4 text-[11px] font-medium tracking-[0.16em] uppercase px-3 py-1.5 rounded-full bg-white/90 text-[#0D0C14]">Production process</span>
            </div>
          </Parallax>
        </div>
      </section>

    </div>
  );
}
