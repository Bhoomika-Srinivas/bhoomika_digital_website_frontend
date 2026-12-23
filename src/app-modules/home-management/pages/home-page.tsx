import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle, Upload, Palette, Printer, PackageCheck, Zap, Gem, PenTool, Boxes } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import LogoIntro from '@/components/intro/logo-intro';
import InMotionVideo from '@/components/shared/in-motion-video';
import { PrintArt } from '@/components/brand/print-art';
import { CategoryTile } from '@/components/brand/category-tile';
import { CATEGORIES } from '@/shared/data/categories';
import { PRODUCTS } from '@/shared/data/products';
import { CATEGORY_VISUALS } from '@/config/category-visuals';
import { BUSINESS } from '@/config/business';
import {
  CmykBar, CropMarks, Eyebrow, InkBlobs, Marquee, Reveal, Stagger, StaggerItem, WordReveal,
} from '@/components/motion/motion';

const EASE = [0.16, 1, 0.3, 1] as const;

// ── Data ──────────────────────────────────────────────────────────────────────

const TICKER = [
  'Visiting cards', 'Flex banners', 'Glow sign boards', 'Brochures', 'Standees', 'Letterheads',
  'Vinyl prints', 'Certificates', 'Canopies', 'T-shirts', 'Acrylic boards', 'Frosted film',
];

const STEPS = [
  { icon: Upload,       color: '#00AEEF', title: 'Send your idea',  desc: 'Share a file, a sketch or just a WhatsApp message with what you need.' },
  { icon: Palette,      color: '#EC008C', title: 'We set it up',    desc: 'We check sizes, colours and material, and send you a proof to approve.' },
  { icon: Printer,      color: '#FFDE00', title: 'Press time',      desc: 'Your job runs on our machines, from a single card to a full shopfront.' },
  { icon: PackageCheck, color: '#ffffff', title: 'Ready to go',     desc: 'Finished, packed and ready for pickup, delivery or installation.' },
];

const WHY = [
  { icon: Zap,     title: 'Fast turnaround', desc: 'We understand the speed of business. Quick production without cutting corners.' },
  { icon: Gem,     title: 'Quality materials', desc: 'Good paper stocks, inks and finishes, picked for how and where your print will be used.' },
  { icon: PenTool, title: 'Design support', desc: 'We review and tidy your files so they print sharp, or design from scratch.' },
  { icon: Boxes,   title: 'Volume orders', desc: 'Custom quotes for bulk runs, branches and events, sized to your needs.' },
];

const BESTSELLERS = ['letterheads', 'brochures-catalogues', 'flex-printing', '3d-led-acrylic', 'shape-cut-standees', 'canvas-frames', 'round-neck-tshirts', 'frosted-glass-film']
  .map((slug) => PRODUCTS.find((p) => p.slug === slug))
  .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));

// ── Sections ──────────────────────────────────────────────────────────────────

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden text-white grain" style={{ background: '#0D0C14' }}>
      <InkBlobs />

      <div className="relative max-w-[1320px] mx-auto px-5 md:px-12 pt-[112px] md:pt-[140px] pb-16 md:pb-24 grid md:grid-cols-[1.05fr_0.95fr] gap-14 md:gap-10 items-center md:min-h-[100svh]">
        <motion.div style={{ y: textY }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <Eyebrow dark>Print · Branding · Signage — {BUSINESS.city}</Eyebrow>
          </motion.div>

          <h1 className="font-display mt-7" style={{ fontWeight: 900, fontSize: 'clamp(56px, 9.4vw, 148px)', lineHeight: 0.86, letterSpacing: '-0.05em' }}>
            <WordReveal lines={['Print.', '[Brand.]', 'Stand out.']} accent="#00AEEF" delay={0.15} />
          </h1>

          <motion.p
            className="mt-8 text-[17px] md:text-[20px] leading-relaxed text-white/65 max-w-[30rem]"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
          >
            Cards, banners, glow boards and everything in between, printed with colour that pops off the page.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row gap-3"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
          >
            <Link to="/contact" className="btn btn-primary">Get a custom quote <ArrowRight size={17} /></Link>
            <Link to="/products" className="btn btn-ghost-dark">Explore products</Link>
          </motion.div>

          <motion.div
            className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-[12px] font-semibold tracking-[0.12em] uppercase text-white/50"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}
          >
            <span className="inline-flex items-center gap-2"><MessageCircle size={14} style={{ color: '#00AEEF' }} /> Quotes on WhatsApp</span>
            <span className="inline-flex items-center gap-2"><PenTool size={14} style={{ color: '#EC008C' }} /> Design help included</span>
            <span className="inline-flex items-center gap-2"><Boxes size={14} style={{ color: '#FFDE00' }} /> One card to bulk runs</span>
          </motion.div>
        </motion.div>

        {/* ── The banner animation, framed like a print on the cutting table ── */}
        <motion.div
          className="relative"
          style={{ y: videoY }}
          initial={{ opacity: 0, scale: 0.9, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
        >
          <div className="crop-marks text-white/60" style={{ rotate: '-2deg' }}>
            <CropMarks />
            <div className="relative overflow-hidden rounded-[22px] aspect-[4/5] md:aspect-[4/5]" style={{ boxShadow: '0 40px 90px -30px rgba(0,174,239,0.35), 0 30px 60px -30px rgba(236,0,140,0.45)' }}>
              <video
                autoPlay muted loop playsInline poster="/hero-poster.webp" aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: '62% 30%' }}
              >
                <source src="/Hero_Animation.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(13,12,20,0.55))' }} />
            </div>
          </div>

          {/* Floating CMYK swatch card */}
          <motion.div
            className="absolute -left-4 md:-left-10 bottom-10 rounded-2xl p-3.5 bg-white text-[#0D0C14] shadow-2xl"
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.9, ease: EASE }}
          >
            <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#5E5B6E] mb-2">Process colour</p>
            <div className="flex gap-1.5">
              {[['C', '#00AEEF'], ['M', '#EC008C'], ['Y', '#FFDE00'], ['K', '#0D0C14']].map(([l, c]) => (
                <motion.span key={l} className="grid place-items-center w-9 h-9 rounded-lg text-[13px] font-black"
                  style={{ background: c, color: l === 'Y' ? '#0D0C14' : '#fff' }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: ['C', 'M', 'Y', 'K'].indexOf(l) * 0.18, ease: 'easeInOut' }}
                >
                  {l}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Spinning badge */}
          <motion.div
            className="absolute -top-6 -right-2 md:-right-6 w-28 h-28 md:w-32 md:h-32"
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4, duration: 0.8, ease: EASE }}
          >
            <motion.svg viewBox="0 0 100 100" className="w-full h-full" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}>
              <defs><path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <circle cx="50" cy="50" r="49" fill="#FFDE00" />
              <text fontSize="10.5" fontWeight="800" letterSpacing="2.2" fill="#0D0C14">
                <textPath href="#badge-circle">PRINTED IN {BUSINESS.city.toUpperCase()} • QUOTES ON WHATSAPP •</textPath>
              </text>
            </motion.svg>
            <ArrowUpRight className="absolute inset-0 m-auto" size={30} color="#0D0C14" strokeWidth={2.5} />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="hidden md:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-white/40 text-[10px] tracking-[0.3em] uppercase"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
      >
        Scroll
        <motion.span className="block w-px h-10 bg-white/40 origin-top" animate={{ scaleY: [0, 1, 0], y: [0, 0, 20] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
      </motion.div>
    </section>
  );
}

function Ticker() {
  return (
    <section className="relative py-10 md:py-14 overflow-hidden" style={{ background: '#F5F3EE' }} aria-label="What we print">
      <div style={{ transform: 'rotate(-2.5deg)', margin: '0 -2%' }}>
        <Marquee speed={34} className="py-4 md:py-5" style={{ background: '#FFDE00' }}>
          {TICKER.map((t) => (
            <span key={t} className="font-display flex items-center gap-6 md:gap-10 pr-6 md:pr-10 text-[#0D0C14] whitespace-nowrap"
              style={{ fontWeight: 900, fontSize: 'clamp(26px, 4vw, 52px)', letterSpacing: '-0.03em' }}>
              {t}
              <span className="inline-block w-4 h-4 md:w-5 md:h-5 rounded-full" style={{ background: '#EC008C' }} />
            </span>
          ))}
        </Marquee>
      </div>
      <div className="-mt-3" style={{ transform: 'rotate(1.5deg)', margin: '0 -2%' }}>
        <Marquee speed={46} className="py-3" style={{ background: '#0D0C14', ['--marquee-speed' as string]: '46s' }}>
          {TICKER.slice().reverse().map((t) => (
            <span key={t} className="flex items-center gap-6 pr-6 text-white/85 text-[13px] md:text-[15px] font-bold tracking-[0.2em] uppercase whitespace-nowrap">
              {t}
              <span style={{ color: '#00AEEF' }}>✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="max-w-[1320px] mx-auto px-5 md:px-12 pt-16 md:pt-24 pb-20 md:pb-28">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
        <div>
          <Reveal><Eyebrow>Categories</Eyebrow></Reveal>
          <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 900, fontSize: 'clamp(38px, 6vw, 84px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Everything', 'your brand [prints.]']} accent="#EC008C" />
          </h2>
        </div>
        <Reveal delay={0.2}>
          <Link to="/products" className="btn btn-ghost">All products <ArrowRight size={16} /></Link>
        </Reveal>
      </div>

      <Stagger className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-5">
        {CATEGORIES.map((cat, i) => {
          // Bento rows on desktop: 4+2 | 2+2+2 | 2+4 | 3+3
          const span = ['md:col-span-4', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-4', 'md:col-span-3', 'md:col-span-3'][i] ?? 'md:col-span-2';
          return (
            <StaggerItem key={cat.slug} className={`${span} ${i === 0 ? 'col-span-2' : ''}`}>
              <CategoryTile cat={cat} wide={i === 0} />
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}

function InMotion() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  const cardScale = useTransform(scrollYProgress, [0, 0.35], [0.9, 1]);

  return (
    <section ref={ref} className="relative px-3 md:px-6" style={{ background: '#F5F3EE' }}>
      <motion.div className="relative overflow-hidden h-[78vh] md:h-[92vh] rounded-[24px] md:rounded-[32px]" style={{ scale: cardScale }}>
        <motion.div className="absolute inset-0" style={{ scale: videoScale }}>
          <InMotionVideo src="/in-motion.mp4" poster="/in-motion-poster.webp" className="absolute inset-0 w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, rgba(13,12,20,0.92) 0%, rgba(13,12,20,0.35) 50%, rgba(13,12,20,0.15) 100%)' }} />
        <div className="absolute inset-0 flex items-end">
          <div className="w-full max-w-[1320px] mx-auto px-5 md:px-12 pb-12 md:pb-20 text-white">
            <Reveal><Eyebrow dark>In motion</Eyebrow></Reveal>
            <h2 className="font-display mt-5" style={{ fontWeight: 900, fontSize: 'clamp(44px, 8vw, 128px)', lineHeight: 0.88, letterSpacing: '-0.045em' }}>
              <WordReveal inView lines={['Straight off', 'our [press.]']} accent="#FFDE00" />
            </h2>
            <Reveal delay={0.25} className="mt-7 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              <p className="text-white/70 text-[16px] md:text-[18px] max-w-md">
                Banners, flex and posters, printed in our own shop and ready for your brand.
              </p>
              <Link to="/solutions" className="btn btn-ghost-dark self-start">See what we make <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Process() {
  return (
    <section className="max-w-[1320px] mx-auto px-5 md:px-12 py-20 md:py-32">
      <div className="max-w-3xl">
        <Reveal><Eyebrow>How it works</Eyebrow></Reveal>
        <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 900, fontSize: 'clamp(38px, 6vw, 84px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
          <WordReveal inView lines={['From file', 'to [finish.]']} accent="#2D24B5" />
        </h2>
      </div>

      <div className="relative mt-14 md:mt-20">
        <CmykBar height={4} className="hidden md:flex absolute top-[30px] left-0" />
        <Stagger className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.title}>
                <div className="relative group">
                  <span className="relative z-10 grid place-items-center w-[64px] h-[64px] rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                    style={{ background: '#0D0C14', color: s.color === '#ffffff' ? '#fff' : s.color, boxShadow: `0 0 0 6px #F5F3EE` }}>
                    <Icon size={26} />
                  </span>
                  <p className="mt-7 text-[12px] font-bold tracking-[0.18em] uppercase text-[#5E5B6E]">Step 0{i + 1}</p>
                  <h3 className="font-display mt-2 text-[#0D0C14]" style={{ fontWeight: 800, fontSize: 24, letterSpacing: '-0.02em' }}>{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#5E5B6E]">{s.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

function Bestsellers() {
  const scroller = useRef<HTMLDivElement>(null);
  const nudge = (dir: number) => scroller.current?.scrollBy({ left: dir * scroller.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section className="relative overflow-hidden py-20 md:py-28 text-white" style={{ background: '#0D0C14' }}>
      <div className="max-w-[1320px] mx-auto px-5 md:px-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
        <div>
          <Reveal><Eyebrow dark>Popular right now</Eyebrow></Reveal>
          <h2 className="font-display mt-5" style={{ fontWeight: 900, fontSize: 'clamp(38px, 6vw, 84px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Fresh off', 'the [line.]']} accent="#EC008C" />
          </h2>
        </div>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button key={d} onClick={() => nudge(d)} aria-label={d < 0 ? 'Previous' : 'Next'}
              className="grid place-items-center w-12 h-12 rounded-full border border-white/20 hover:bg-white hover:text-[#0D0C14] transition-colors active:scale-95">
              <ArrowRight size={18} style={{ transform: d < 0 ? 'rotate(180deg)' : undefined }} />
            </button>
          ))}
        </div>
      </div>

      <div ref={scroller} className="hide-scrollbar flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 bestseller-row"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') nudge(1); if (e.key === 'ArrowLeft') nudge(-1); }} tabIndex={0} aria-label="Popular products">
        {BESTSELLERS.map((p, i) => (
          <motion.div key={p.slug} className="snap-start shrink-0 w-[74vw] sm:w-[44vw] md:w-[340px] min-w-0"
            initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.9, delay: i * 0.06, ease: EASE }}>
            <Link to={`/category/${p.categorySlug}/${p.slug}`} className="group block">
              <div className="aspect-[4/5] rounded-[22px] overflow-hidden ring-1 ring-white/12 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2">
                <PrintArt category={p.categorySlug} title={p.name} seed={p.slug} size="lg" />
              </div>
              <div className="flex items-start justify-between gap-3 mt-5">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-white/45">{CATEGORY_VISUALS[p.categorySlug].short}</p>
                  <h3 className="font-display mt-1.5 text-[20px]" style={{ fontWeight: 800, letterSpacing: '-0.02em' }}>{p.name}</h3>
                </div>
                <span className="shrink-0 grid place-items-center w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#EC008C] transition-colors duration-300">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32 text-white" style={{ background: '#2D24B5' }}>
      <div className="absolute inset-0 halftone pointer-events-none" style={{ color: 'rgba(255,255,255,0.12)', WebkitMaskImage: 'radial-gradient(circle at 85% 15%, black, transparent 55%)', maskImage: 'radial-gradient(circle at 85% 15%, black, transparent 55%)' }} />
      <div className="relative max-w-[1320px] mx-auto px-5 md:px-12 grid md:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-20 items-start">
        <div className="md:sticky md:top-32">
          <Reveal><Eyebrow dark>Why us</Eyebrow></Reveal>
          <h2 className="font-display mt-5" style={{ fontWeight: 900, fontSize: 'clamp(38px, 6vw, 84px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Built for', 'brands that', '[mean] [it.]']} accent="#FFDE00" />
          </h2>
          <Reveal delay={0.3}>
            <Link to="/about" className="btn btn-ghost-dark mt-10">Our story <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
        <Stagger className="grid sm:grid-cols-2 gap-4 md:gap-5">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            return (
              <StaggerItem key={w.title} className={i % 2 === 1 ? 'sm:mt-12' : ''}>
                <div className="group h-full rounded-[22px] p-7 md:p-8 transition-colors duration-500 hover:bg-white hover:text-[#0D0C14]" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)' }}>
                  <span className="grid place-items-center w-12 h-12 rounded-xl transition-transform duration-500 group-hover:rotate-12" style={{ background: ['#00AEEF', '#EC008C', '#FFDE00', '#0D0C14'][i], color: i === 2 ? '#0D0C14' : '#fff' }}>
                    <Icon size={22} />
                  </span>
                  <h3 className="font-display mt-8 text-[22px]" style={{ fontWeight: 800, letterSpacing: '-0.02em' }}>{w.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed opacity-70">{w.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="bg-background text-on-surface">
      <LogoIntro />
      <Hero />
      <Ticker />
      <Categories />
      <InMotion />
      <Process />
      <Bestsellers />
      <WhyUs />
    </div>
  );
}
