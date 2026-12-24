import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { BUSINESS } from '@/config/business';
import { Link } from 'react-router-dom';
import { ArrowRight, Printer, UserRound } from 'lucide-react';
import { CATEGORIES } from '@/shared/data/categories';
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

// The founder's awards and roles, as printed in the shop's own catalogue
const FOUNDER_HONOURS = [
  'Business Excellence Award 2022, IIB (Icons of Indian Business) Bangalore: Best Designers & Digital Printers',
  'Kannada Rajyothsava Award 2024, Davangere',
  'Panel Chairman, KASSIA (Karnataka Small Scale Industrial Association), Bangalore',
  'President, Davangere District Advertising Hoardings Association',
  'President, Davangere District Flex Printers Association',
  'Secretary, Davangere Textile Park',
  'President, Pattasali Nekara Samaja, Davangere',
  'President, Karnataka Rakshana Vedike (Davangere, Industrialist Panel)',
  'President, Davangere Chitrakala Parishath',
];

// Our machines. Names, pictures and what each prints are from the shop's own portfolio.
// To change a picture, put it in /public/machines and point photo at it.
const MACHINES: { name: string; prints: string; photo?: string }[] = [
  { name: 'Eco solvent print', photo: '/machines/eco-solvent.webp', prints: 'Star flex, backlit, vinyl, one way vision, reflective media, glass etching, wallpaper, canvas and photo prints with lamination' },
  { name: 'Solvent flex print', photo: '/machines/solvent-flex.webp', prints: 'Flex banners, black back media, star flex, vinyl, backlit, mesh, hoardings, sign boards, glow sign boards and reflective prints' },
  { name: 'UV print', photo: '/machines/uv.webp', prints: 'Glass, acrylic, canvas, foam, sun pack, wood, tiles, ACP and fabric' },
  { name: 'Textile print', photo: '/machines/textile.webp', prints: 'Cloth banners, flags, T-shirts, clothes, and furniture and interior fabrics' },
];

const STATS = [
  { to: 500,   suffix: '+', label: 'Businesses served', color: '#2E3347' },
  { to: 50000, suffix: '+', label: 'Orders delivered',  color: '#2E3347' },
  { to: 10,    suffix: '+', label: 'Years of craft',    color: '#2E3347' },
  { to: 4.9,   suffix: '★', label: 'Average rating',    color: '#2E3347', decimal: true },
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
        image="/work/roadside-hoardings.webp"
        title={['Precision print.', '[Powerful] brands.']}
        accent="#FFFFFF"
        intro="Bhoomika Digital was built on one belief: great print changes how a business is seen. Every board, banner and sign we make carries your brand's ambition."
      />

      {/* ── Stats: one slim strip ── */}
      <section className="border-b border-[#E0DBD1] bg-white/60">
        <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-[#E0DBD1]">
          {STATS.map((st, i) => (
            <div key={st.label} className={`flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3 min-w-0 py-3.5 md:py-5 ${i % 2 ? 'pl-4 md:pl-6' : 'md:pl-6 first:pl-0'} ${i > 1 ? 'border-t md:border-t-0 border-[#E0DBD1]' : ''}`}>
              <span className="font-display text-[#0D0C14] text-[20px] md:text-[28px]" style={{ fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>
                <Counter to={st.to} suffix={st.suffix} decimal={st.decimal} />
              </span>
              <span className="text-[10.5px] md:text-[11px] font-medium tracking-[0.12em] uppercase text-[#6B6880] leading-tight">{st.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Story ── */}
      <section className="relative overflow-hidden" style={{ background: '#F5F3EE' }}>
        <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-10 md:py-16 grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div>
            <Reveal><Eyebrow>Our story</Eyebrow></Reveal>
            <h2 className="font-display mt-4 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['From one machine', 'to a full [print] [shop.]']} accent="#0D0C14" />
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
                <img src="/work/on-the-press.webp" alt="" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 left-3 md:-left-5 px-4 py-2.5 text-white" style={{ background: '#0D0C14' }}>
                <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-white/60">Est. in {BUSINESS.city}</p>
                <p className="font-display mt-0.5 text-[18px]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>Since 2014</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Message from the founder. The photo and words go in config/business.ts ── */}
      <section className="border-t border-[#E4E1DA]" style={{ background: '#F5F3EE' }}>
        <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-10 md:py-14 grid md:grid-cols-[280px_1fr] gap-6 md:gap-14 items-center">
          <Reveal>
            <div className="aspect-[4/5] max-w-[220px] md:max-w-none overflow-hidden bg-[#E9E6E0] grid place-items-center">
              {BUSINESS.founderPhoto ? (
                <img loading="lazy" src={BUSINESS.founderPhoto} alt={BUSINESS.founderName ? `${BUSINESS.founderName}, founder of ${BUSINESS.name}` : `Founder of ${BUSINESS.name}`} className="w-full h-full object-contain object-bottom pt-4" />
              ) : (
                <span className="flex flex-col items-center gap-2 text-[#8A879A]">
                  <UserRound size={34} strokeWidth={1.4} />
                  <span className="text-[10.5px] font-semibold tracking-[0.16em] uppercase">Founder photo</span>
                </span>
              )}
            </div>
          </Reveal>
          <div>
            <Reveal><Eyebrow>A message from our founder</Eyebrow></Reveal>
            {BUSINESS.founderMessage.length > 0 ? (
              <Reveal delay={0.1} className="mt-4 space-y-3.5">
                {BUSINESS.founderMessage.map((para, i) => (
                  <p key={i} className={i === 0 ? 'font-display text-[#0D0C14] text-[18px] md:text-[24px] leading-snug' : 'text-[14px] md:text-[15.5px] leading-[1.7] text-[#3D3A4C]'} style={i === 0 ? { fontWeight: 700, letterSpacing: '-0.02em' } : undefined}>{para}</p>
                ))}
              </Reveal>
            ) : (
              <Reveal delay={0.1}>
                <p className="mt-4 font-display text-[#8A879A] text-[18px] md:text-[24px] leading-snug" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>Our founder's words are coming soon.</p>
              </Reveal>
            )}
            {BUSINESS.founderName && (
              <Reveal delay={0.2}>
                <p className="font-display mt-5 text-[16px] text-[#0D0C14]" style={{ fontWeight: 700 }}>{BUSINESS.founderName}</p>
                <p className="mt-0.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#5E5B6E]">{BUSINESS.founderTitle}, {BUSINESS.name}</p>
              </Reveal>
            )}
            <Reveal delay={0.25}>
              <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[12px] md:text-[13px] leading-snug text-[#3D3A4C]">
                {FOUNDER_HONOURS.map((h) => (
                  <li key={h} className="flex gap-2"><span className="mt-[7px] w-1 h-1 shrink-0 bg-[#0D0C14]" aria-hidden="true" />{h}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Our machines: each with what it prints ── */}
      <section className="border-t border-[#E4E1DA]" style={{ background: '#F5F3EE' }}>
        <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-10 md:py-14">
          <h2 className="font-display mb-4 md:mb-6 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Our', '[machines.]']} accent="#0D0C14" />
          </h2>
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-4">
            {MACHINES.map((m) => (
              <StaggerItem key={m.name}>
                <div className="h-full bg-white border border-[#E4E1DA]">
                  <div className={`aspect-[4/3] overflow-hidden grid place-items-center ${m.photo ? 'bg-white' : 'bg-[#E4E1DA]'}`}>
                    {m.photo ? (
                      <img src={m.photo} alt={m.name} loading="lazy" className="w-full h-full object-contain p-2 md:p-3" />
                    ) : (
                      <span className="flex flex-col items-center gap-1.5 text-[#8A879A]">
                        <Printer size={26} strokeWidth={1.4} />
                        <span className="text-[9.5px] md:text-[10.5px] font-semibold tracking-[0.16em] uppercase">Machine photo</span>
                      </span>
                    )}
                  </div>
                  <div className="p-2.5 md:p-3.5">
                    <h3 className="font-display text-[13px] md:text-[16px] leading-tight text-[#0D0C14]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{m.name}</h3>
                    <p className="mt-1 text-[11px] md:text-[12.5px] leading-snug text-[#5E5B6E]">{m.prints}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── A sliding row of everything we print, straight into the products ── */}
      <section className="pt-8 md:pt-12 pb-10 md:pb-14" style={{ background: '#F5F3EE' }}>
        <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 mb-4 md:mb-5 flex items-end justify-between gap-4">
          <h2 className="font-display text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(20px, 2.2vw, 32px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
            See everything we <span className="font-accent">print.</span>
          </h2>
          <Link to="/products" className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] md:text-[14px] font-semibold text-[#0D0C14] underline underline-offset-4 decoration-[#0D0C14]/25 hover:decoration-[#0D0C14]">All products <ArrowRight size={14} /></Link>
        </div>
        {/* One sliding row of the product categories, each a photo with its name */}
        <div className="marquee overflow-hidden">
          <div className="marquee-track" style={{ ['--marquee-speed' as string]: '60s' }}>
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0" aria-hidden={k === 1}>
                {CATEGORIES.map((c) => {
                  const pic = categoryPicture(c.slug);
                  return (
                    <li key={c.slug} className="shrink-0 w-[130px] md:w-[190px] mr-2.5 md:mr-3.5">
                      <Link to={`/category/${c.slug}`} tabIndex={k === 1 ? -1 : undefined} className="group block bg-white border border-[#E4E1DA]">
                        <span className="block aspect-[4/5] overflow-hidden bg-[#E4E1DA]">
                          {pic && <img src={pic} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]" />}
                        </span>
                        <span className="block px-2 py-2 md:px-2.5 md:py-2.5 font-display text-[11.5px] md:text-[13.5px] leading-tight text-[#0D0C14]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{c.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
