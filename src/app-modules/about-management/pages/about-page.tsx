import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { BUSINESS } from '@/config/business';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { categoryPicture } from '@/config/product-photos';
import { PageHero } from '@/components/brand/page-hero';
import { Eyebrow, Reveal, Stagger, StaggerItem, WordReveal } from '@/components/motion/motion';

// ── Counter that ticks up when it scrolls into view ──────────────────────────
function Counter({ to, suffix = '', decimal = false }: { to: number; suffix?: string; decimal?: boolean }) {
  const [count, setCount] = useState(decimal ? to : 0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || decimal) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(to); return; }
    const duration = 1800;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - t, 3)) * to));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, decimal]);

  return <span ref={ref}>{decimal ? to.toFixed(1) : count.toLocaleString('en-IN')}{suffix}</span>;
}

// ── Data ──────────────────────────────────────────────────────────────────────

const STATS = [
  { to: 500,   suffix: '+', label: 'Businesses served', color: '#2E3347' },
  { to: 50000, suffix: '+', label: 'Orders delivered',  color: '#2E3347' },
  { to: 10,    suffix: '+', label: 'Years of craft',    color: '#2E3347' },
  { to: 4.9,   suffix: '★', label: 'Average rating',    color: '#2E3347', decimal: true },
];

const CAPABILITIES = [
  { title: 'Business stationery',      desc: 'Cards, letterheads, bill books and ID cards.',               to: '/category/business-stationery',   color: '#2E3347' },
  { title: 'Certificates & awards',    desc: 'Certificates, trophies and plaques.',                          to: '/category/certificates-awards',   color: '#2E3347' },
  { title: 'Glass & film',             desc: 'Frosted film, one-way vision and glass prints.',              to: '/category/glass-film',            color: '#2E3347' },
  { title: 'Photo & wall decor',       desc: 'Frames, canvas prints and wall clocks.',                      to: '/category/photo-wall-decor',      color: '#2E3347' },
  { title: 'Marketing & promotional',  desc: 'Flyers, brochures, posters and standees.',                   to: '/category/marketing-promotional', color: '#2E3347' },
  { title: 'Signage & glow boards',    desc: 'LED acrylic boards, backlit signs and exterior displays.',   to: '/category/signage-glow',          color: '#2E3347' },
  { title: 'Events & exhibitions',     desc: 'Backdrops, canopies, flags and registration kits.',          to: '/category/exhibition-event',      color: '#2E3347' },
  { title: 'Corporate space branding', desc: 'Glass films, wall graphics and acrylic name boards.',        to: '/category/corporate-branding',    color: '#2E3347' },
  { title: 'Apparel & merchandise',    desc: 'Branded t-shirts, caps and umbrellas.',                      to: '/category/apparel-accessories',   color: '#2E3347' },
];



const STORY = [
  `We started as a small print shop in ${BUSINESS.city} with a single offset machine and an obsession with quality. Every job taught us something new — about materials, colour science, and what it truly means to represent a brand in print.`,
  'Today, we run a full-service print and branding facility serving companies across India who refuse to settle for mediocre — from first-time founders to enterprise teams running multi-location rollouts.',
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <div style={{ background: '#F5F3EE' }}>
      <PageHero
        eyebrow="About us"
        image="/business-stationery-cover.webp"
        title={['Precision print.', '[Powerful] brands.']}
        accent="#C9C3E6"
        intro="Bhoomika Digital was built on one belief: great print changes how a business is seen. Every card, board and banner we make carries your brand's ambition."
      />

      {/* ── Stats: one slim strip ── */}
      <section className="border-b border-[#E0DBD1] bg-white/60">
        <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-[#E0DBD1]">
          {STATS.map((st, i) => (
            <div key={st.label} className={`flex items-baseline gap-2 md:gap-3 py-3.5 md:py-5 ${i % 2 ? 'pl-4 md:pl-6' : 'md:pl-6 first:pl-0'} ${i > 1 ? 'border-t md:border-t-0 border-[#E0DBD1]' : ''}`}>
              <span className="font-display text-[#0D0C14] text-[20px] md:text-[28px]" style={{ fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>
                <Counter to={st.to} suffix={st.suffix} decimal={st.decimal} />
              </span>
              <span className="text-[10.5px] md:text-[11px] font-medium tracking-[0.12em] uppercase text-[#6B6880] leading-tight">{st.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Story, on a slow, watery light background ── */}
      <section className="water-stage relative overflow-hidden">
        <div className="water-blob water-blob-a" aria-hidden="true" />
        <div className="water-blob water-blob-b" aria-hidden="true" />
        <div className="water-blob water-blob-c" aria-hidden="true" />
        <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-10 md:py-16 grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div>
            <Reveal><Eyebrow>Our story</Eyebrow></Reveal>
            <h2 className="font-display mt-4 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['From one machine', 'to a full [print] [shop.]']} accent="#8E4A6A" />
            </h2>
            <div className="mt-5 space-y-3.5">
              {STORY.map((para, i) => (
                <Reveal key={i} delay={0.1 + i * 0.1}>
                  <p className="text-[14px] md:text-[15.5px] leading-[1.7] text-[#3D3A4C]">{para}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden shadow-[0_30px_60px_-34px_rgba(13,12,20,0.55)]">
                <img src="/work/on-the-press.webp" alt="" loading="lazy" className="w-full h-full object-cover ken-burns" />
              </div>
              <div className="absolute -bottom-4 left-3 md:-left-5 px-4 py-2.5 text-white" style={{ background: '#2E3347' }}>
                <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-white/60">Est. in {BUSINESS.city}</p>
                <p className="font-display mt-0.5 text-[18px]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>Since 2014</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── What we do: photo tiles you can scan across ── */}
      <section className="relative py-10 md:py-14 text-[#0D0C14]" style={{ background: '#F5F3EE' }}>
        <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10">
          <div className="flex flex-row items-end justify-between gap-4 mb-5 md:mb-8">
            <h2 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['Full-service print', '& [branding.]']} accent="#8E4A6A" />
            </h2>
            <Link to="/products" className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] md:text-[14px] font-semibold underline underline-offset-4 decoration-[#0D0C14]/25 hover:decoration-[#0D0C14]">All products <ArrowRight size={14} /></Link>
          </div>
          <Stagger className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-2.5 md:gap-4">
            {CAPABILITIES.map((c) => {
              const slug = c.to.split('/').pop() ?? '';
              const pic = categoryPicture(slug);
              return (
                <StaggerItem key={c.title}>
                  <Link to={c.to} className="group block h-full bg-white border border-[#E0DBD1] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-26px_rgba(13,12,20,0.5)]">
                    <div className="aspect-[16/10] overflow-hidden bg-[#ECE8E0]">
                      {pic && <img src={pic} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]" />}
                    </div>
                    <div className="p-2.5 md:p-3.5">
                      <p className="font-display text-[13px] md:text-[15px] leading-tight flex items-center justify-between gap-2" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
                        {c.title} <ArrowUpRight size={14} className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </p>
                      <p className="hidden md:block mt-1 text-[12px] leading-snug text-[#6B6880]">{c.desc}</p>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ── Founder message (shown once BUSINESS.founderName is set) ── */}
      {BUSINESS.founderName && (
        <section className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-12 md:py-16 grid md:grid-cols-[340px_1fr] gap-12 md:gap-20 items-start">
          <Reveal>
            <div className="aspect-[3/4] overflow-hidden bg-white">
              <img loading="lazy" src={BUSINESS.founderPhoto || '/logo.jpg'} alt={`${BUSINESS.founderName}, founder of ${BUSINESS.name}`} className="w-full h-full object-cover object-top" />
            </div>
            <p className="font-display mt-5 text-[20px] text-[#0D0C14]" style={{ fontWeight: 700 }}>{BUSINESS.founderName}</p>
            <p className="mt-1 text-[12px] font-medium tracking-[0.14em] uppercase text-[#5E5B6E]">Founder, {BUSINESS.name}</p>
          </Reveal>
          <div>
            <Reveal><Eyebrow>A message from our founder</Eyebrow></Reveal>
            <Reveal delay={0.1}>
              <blockquote className="font-display mt-6 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 34px)', lineHeight: 1.25, letterSpacing: '-0.02em' }}>
                Print is not just paper and ink. It is the first physical handshake between a brand and its customer. We built Bhoomika Digital to make that moment extraordinary — for every business, at every scale.
              </blockquote>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 space-y-4">
              {[
                  'When I started this company, I had one printing machine and one principle: no job leaves our facility unless it is something I would be proud to hand to my own client.',
                  'Over the years, that principle has become the culture. Our team, our processes, and our partnerships are all built around delivering work that earns the trust of serious brands.',
                  'Whether you are placing your first order or your five hundredth — you have our commitment that your brand will be treated with the same care as ours.',
                ].map((para, i) => (
                <p key={i} className="text-[16px] leading-[1.75] text-[#5E5B6E]">{para}</p>
              ))}
            </Reveal>
          </div>
        </section>
      )}

    </div>
  );
}
