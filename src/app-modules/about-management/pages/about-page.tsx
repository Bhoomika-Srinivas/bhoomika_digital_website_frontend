import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { BUSINESS } from '@/config/business';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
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
  { to: 500,   suffix: '+', label: 'Businesses served', color: '#5FA9C4' },
  { to: 50000, suffix: '+', label: 'Orders delivered',  color: '#B23A6E' },
  { to: 10,    suffix: '+', label: 'Years of craft',    color: '#D8B85C' },
  { to: 4.9,   suffix: '★', label: 'Average rating',    color: '#3A3480', decimal: true },
];

const CAPABILITIES = [
  { title: 'Business stationery',      desc: 'Cards, letterheads, bill books and ID cards.',               to: '/category/business-stationery',   color: '#3A3480' },
  { title: 'Marketing & promotional',  desc: 'Flyers, brochures, posters and standees.',                   to: '/category/marketing-promotional', color: '#B23A6E' },
  { title: 'Signage & glow boards',    desc: 'LED acrylic boards, backlit signs and exterior displays.',   to: '/category/signage-glow',          color: '#5FA9C4' },
  { title: 'Events & exhibitions',     desc: 'Backdrops, canopies, flags and registration kits.',          to: '/category/exhibition-event',      color: '#D8B85C' },
  { title: 'Corporate space branding', desc: 'Glass films, wall graphics and acrylic name boards.',        to: '/category/corporate-branding',    color: '#5FA9C4' },
  { title: 'Apparel & merchandise',    desc: 'Branded t-shirts, caps and umbrellas.',                      to: '/category/apparel-accessories',   color: '#B23A6E' },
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
        accent="#D8B85C"
        intro="Bhoomika Digital was built on one belief: great print changes how a business is seen. Every card, board and banner we make carries your brand's ambition."
      />

      {/* ── Stats ── */}
      <section className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-8 md:pt-12 pb-14 md:pb-20">
        <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden bg-[#DCD8D0] border border-[#DCD8D0]">
          {STATS.map((s) => (
            <StaggerItem key={s.label} className="bg-[#F5F3EE] p-6 md:p-9">
              <span className="block w-8 h-1.5 mb-6" style={{ background: s.color }} />
              <p className="font-display text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(24px, 3.4vw, 48px)', lineHeight: 0.9, letterSpacing: '-0.04em' }}>
                <Counter to={s.to} suffix={s.suffix} decimal={s.decimal} />
              </p>
              <p className="mt-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#5E5B6E]">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ── Story ── */}
      <section className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pb-20 md:pb-20 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <Reveal><Eyebrow>Our story</Eyebrow></Reveal>
          <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(23px, 3.6vw, 52px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['From one machine', 'to a full [print] [shop.]']} accent="#B23A6E" />
          </h2>
          <div className="mt-8 space-y-5">
            {STORY.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p className="text-[16px] md:text-[17px] leading-[1.75] text-[#5E5B6E]">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal>
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden shadow-[0_40px_80px_-40px_rgba(13,12,20,0.6)]">
              <img src="/work/on-the-press.webp" alt="" loading="lazy" className="w-full h-full object-cover bg-white" />
            </div>
            <div className="absolute -bottom-6 -left-4 md:-left-8 px-5 py-4 text-white shadow-2xl" style={{ background: '#0D0C14' }}>
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase" style={{ color: '#D8B85C' }}>Est. in {BUSINESS.city}</p>
              <p className="font-display mt-1 text-[24px]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>Since 2014</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── What we do: big editorial rows ── */}
      <section className="relative overflow-hidden py-12 md:py-16 text-[#0D0C14]" style={{ background: '#F5F3EE' }}>
        <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10">
          <Reveal><Eyebrow>What we do</Eyebrow></Reveal>
          <h2 className="font-display mt-5 mb-12" style={{ fontWeight: 700, fontSize: 'clamp(23px, 3.6vw, 52px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Full-service print', '& [branding.]']} accent="#B23A6E" />
          </h2>
          <Stagger className="border-t border-[#0D0C14]/12">
            {CAPABILITIES.map((c, i) => (
              <StaggerItem key={c.title}>
                <Link to={c.to} className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 md:gap-10 py-6 md:py-8 border-b border-[#0D0C14]/12 overflow-hidden">
                  <span className="absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] bg-white" />
                  <span className="relative text-[13px] font-medium tracking-[0.12em] md:pl-4" style={{ color: c.color }}>0{i + 1}</span>
                  <span className="relative">
                    <span className="font-display block transition-transform duration-500 group-hover:translate-x-2" style={{ fontWeight: 700, fontSize: 'clamp(20px, 2.6vw, 36px)', lineHeight: 1, letterSpacing: '-0.03em' }}>{c.title}</span>
                    <span className="block mt-2 text-[14px] text-[#5E5B6E]">{c.desc}</span>
                  </span>
                  <ArrowUpRight className="relative md:mr-4 transition-transform duration-500 group-hover:rotate-45" size={28} />
                </Link>
              </StaggerItem>
            ))}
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
