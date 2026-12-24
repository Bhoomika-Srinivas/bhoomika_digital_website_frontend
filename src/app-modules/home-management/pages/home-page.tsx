import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Upload, Palette, Printer, Wrench, Eye, Zap, Gem, PenTool, Boxes } from 'lucide-react';
import { motion } from 'motion/react';
import LogoIntro from '@/components/intro/logo-intro';
import { WorkGallery } from '@/components/brand/work-gallery';
import { ProductRows } from '@/components/products/product-rows';
import { Ticker } from '@/components/brand/ticker';
import { CategoryTile } from '@/components/brand/category-tile';
import { CATEGORIES } from '@/shared/data/categories';
import { TrustedStrip } from '@/components/brand/trusted-strip';
import { Eyebrow, Reveal, Stagger, StaggerItem, WordReveal } from '@/components/motion/motion';

const EASE = [0.16, 1, 0.3, 1] as const;

// ── Data ──────────────────────────────────────────────────────────────────────

const STEPS = [
  { icon: Upload,  title: 'Send your idea', desc: 'A file, a sketch or a WhatsApp message is enough.', pic: '/photos/7414268.webp' },
  { icon: Palette, title: 'We design it',   desc: 'Sizes, colours and material set, with a proof for you.', pic: '/business-stationery-cover.webp' },
  { icon: Printer, title: 'We print it',    desc: 'On our own machines, a single card to a full shopfront.', pic: '/work/on-the-press.webp' },
  { icon: Wrench,  title: 'We fit it',      desc: 'Our team installs boards, film and wraps on site.', pic: '/photos/10126663.webp' },
  { icon: Eye,     title: 'People see it',  desc: 'Your brand, out in the world and getting noticed.', pic: '/hero-building.webp' },
];

const WHY = [
  { icon: Zap,     color: '#B5577F', title: 'Fast turnaround',   desc: 'Quick jobs without cutting corners.' },
  { icon: Gem,     color: '#3A7F8C', title: 'Quality materials', desc: 'Stocks, inks and finishes picked for where it will be used.' },
  { icon: PenTool, color: '#4A4F8C', title: 'Design support',    desc: 'We tidy your files or design from scratch.' },
  { icon: Boxes,   color: '#A07A2E', title: 'Volume orders',     desc: 'Custom quotes for bulk runs, branches and events.' },
];

// ── Sections ──────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative overflow-hidden text-white min-h-[600px] h-[86svh] md:h-auto md:min-h-[680px] flex items-end md:items-center" style={{ background: '#0D0C14' }}>
      {/* The banner animation fills the hero from the very top. Its still frame
          shows at once, so the screen is never empty while the video loads. */}
      <div
        className="hero-video absolute inset-0"
        aria-hidden="true"
        style={{ backgroundImage: 'url(/hero-poster.webp)', backgroundSize: 'cover', backgroundPosition: '55% 30%' }}
      >
        <video
          autoPlay muted loop playsInline poster="/hero-poster.webp"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '55% 30%' }}
        >
          <source src="/Hero_Animation.mp4" type="video/mp4" />
        </video>
      </div>
      {/* Phone: the picture darkens toward the text so it reads as one piece */}
      <div className="md:hidden absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(13,12,20,0.35) 0%, rgba(13,12,20,0) 22%, rgba(13,12,20,0.35) 40%, rgba(13,12,20,0.9) 62%, #0D0C14 100%)' }} />

      {/* Desktop: a light shade on the left only, so the text reads and the video shows across */}
      <div className="hidden md:block absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(90deg, rgba(13,12,20,0.62) 0%, rgba(13,12,20,0.38) 28%, rgba(13,12,20,0.08) 55%, rgba(13,12,20,0) 70%), linear-gradient(180deg, rgba(13,12,20,0.35) 0%, rgba(13,12,20,0) 18%)' }} />

      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pb-16 md:pt-[130px] md:pb-[120px]">
        <div className="md:max-w-[30rem]">
          <h1 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(30px, 4.4vw, 64px)', lineHeight: 0.94, letterSpacing: '-0.04em' }}>
            <WordReveal lines={['Print.', '[Brand.]', 'Stand out.']} accent="#5FA9C4" delay={0.1} />
          </h1>

          <motion.p
            className="mt-3.5 md:mt-5 text-[13.5px] md:text-[16px] leading-relaxed text-white/75 max-w-[26rem]"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
          >
            Cards, banners, glow boards and everything in between, printed with colour that pops off the page.
          </motion.p>

          <motion.div
            className="mt-5 md:mt-7 flex flex-wrap items-center gap-x-4 gap-y-2"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
          >
            <Link to="/solutions" className="btn btn-ghost-dark btn-sm">See our work</Link>
            <Link to="/contact" className="inline-flex items-center gap-1 self-center text-[12px] md:text-[13px] text-white/70 hover:text-white underline underline-offset-4 decoration-white/30">
              Get a custom quote <ArrowRight size={12} />
            </Link>
          </motion.div>

          <motion.ul
            className="mt-4 md:mt-7 flex flex-wrap gap-x-4 gap-y-1 text-[11px] md:text-[12px] text-white/60"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }}
          >
            <li className="inline-flex items-center gap-1.5"><MessageCircle size={13} /> Quotes on WhatsApp</li>
            <li className="inline-flex items-center gap-1.5"><PenTool size={13} /> Design help included</li>
            <li className="inline-flex items-center gap-1.5"><Boxes size={13} /> One card to bulk runs</li>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="cat-stage relative overflow-hidden text-white">
      {/* Slow drifting colour behind the cards, so they float on top */}
      <div className="cat-blob cat-blob-a" aria-hidden="true" />
      <div className="cat-blob cat-blob-b" aria-hidden="true" />
      <div className="cat-blob cat-blob-c" aria-hidden="true" />
      <div className="cat-grain" aria-hidden="true" />

      <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-12 md:pt-16 pb-14 md:pb-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 md:mb-10">
          <div>
            <Reveal><Eyebrow dark>Categories</Eyebrow></Reveal>
            <h2 className="font-display mt-5" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['Everything', 'your brand [prints.]']} accent="#E7B6CB" />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <Link to="/products" className="btn btn-ghost-dark">All products <ArrowRight size={16} /></Link>
          </Reveal>
        </div>

        <Stagger className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 md:gap-4">
          {CATEGORIES.map((cat, i) => {
            // The first one is twice as wide on the widest screens: 2+1+1+1 | 1+1+1+1+1
            const span = i === 0 ? 'col-span-2 md:col-span-1 xl:col-span-2' : '';
            return (
              <StaggerItem key={cat.slug} className={span}>
                <CategoryTile cat={cat} wide={i === 0} floating tall="md:h-[280px]" />
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="relative overflow-hidden text-[#0D0C14] pt-12 md:pt-14 pb-10 md:pb-14" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1920px] mx-auto px-3 md:px-8 lg:px-10">
        <div className="px-2 md:px-0 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-7 md:mb-10">
          <div>
            <Reveal><Eyebrow>Our work</Eyebrow></Reveal>
            <h2 className="font-display mt-5" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.045em' }}>
              <WordReveal inView lines={['Work that', '[speaks.]']} accent="#B23A6E" />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-4 text-[#5E5B6E] text-[14px] md:text-[16px] max-w-md">From visiting cards to building-size banners, printed in our own shop.</p>
            </Reveal>
          </div>
          <Reveal delay={0.25}>
            <Link to="/solutions" className="btn btn-ghost">Full portfolio <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
        <WorkGallery />
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="relative overflow-hidden bg-[#ECE8E0]">
      <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <Reveal><Eyebrow>How it works</Eyebrow></Reveal>
            <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['From file', 'to [finish.]']} accent="#3A3480" />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-[14px] md:text-[15px] leading-relaxed text-[#5E5B6E]">
              One team from the first sketch to the day it goes up. No chasing a designer, a printer and a fitter.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-8 md:mt-12">
          {/* The line that draws itself through the steps */}
          <motion.span
            aria-hidden="true"
            className="hidden md:block absolute left-0 right-0 top-[22px] h-[2px] origin-left bg-[#3A3480]"
            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.8, ease: EASE }}
          />
          <motion.span
            aria-hidden="true"
            className="md:hidden absolute left-[21px] top-0 bottom-0 w-[2px] origin-top bg-[#3A3480]"
            initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.8, ease: EASE }}
          />

          <ol className="relative grid md:grid-cols-5 gap-6 md:gap-5">
            {STEPS.map((st, i) => {
              const Icon = st.icon;
              return (
                <motion.li
                  key={st.title}
                  className="relative grid grid-cols-[44px_1fr] md:grid-cols-1 gap-4 md:gap-0"
                  initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.28, ease: EASE }}
                >
                  <motion.span
                    className="relative z-10 grid place-items-center w-11 h-11 bg-[#0D0C14] text-white"
                    initial={{ scale: 0.4, rotate: -20 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.35 + i * 0.28, ease: EASE }}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                  </motion.span>
                  <div className="md:mt-4">
                    <p className="text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#6B6880]">Step 0{i + 1}</p>
                    <h3 className="font-display mt-1 text-[16px] md:text-[18px] text-[#0D0C14]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{st.title}</h3>
                    <p className="mt-1 text-[13px] leading-snug text-[#5E5B6E]">{st.desc}</p>
                    <div className="mt-3 w-2/3 md:w-full aspect-[16/10] overflow-hidden bg-[#DCD8D0] group">
                      <img src={st.pic} alt="" loading="lazy" className="w-full h-full object-cover ken-burns" style={{ animationDelay: `${i * -3}s` }} />
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-14 pb-12 md:pb-14 text-[#0D0C14]" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-7 md:mb-12">
        <div>
          <Reveal><Eyebrow>Our products</Eyebrow></Reveal>
          <h2 className="font-display mt-5" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Fresh off', 'the [line.]']} accent="#B23A6E" />
          </h2>
        </div>
        <Reveal delay={0.2}>
          <Link to="/products" className="btn btn-ghost">All products <ArrowRight size={16} /></Link>
        </Reveal>
      </div>
      <Reveal y={0}>
        <ProductRows />
      </Reveal>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="cat-stage why-stage relative overflow-hidden text-white">
      <div className="cat-blob cat-blob-a" aria-hidden="true" />
      <div className="cat-blob cat-blob-b" aria-hidden="true" />
      <div className="cat-grain" aria-hidden="true" />
      <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <Reveal><Eyebrow dark>Why us</Eyebrow></Reveal>
            <h2 className="font-display mt-5" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['Built for brands', 'that [mean] [it.]']} accent="#9FD3DD" />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <Link to="/about" className="btn btn-ghost-dark">Our story <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
        <div className="mt-8 md:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            return (
              <motion.div
                key={w.title}
                className="cat-float group relative h-full p-4 md:p-6 bg-white text-[#0D0C14] transition-transform duration-500 hover:-translate-y-1.5"
                initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
              >
                <span className="absolute left-0 top-0 h-[3px] w-0 group-hover:w-full transition-[width] duration-500" style={{ background: w.color }} />
                <motion.span
                  className="grid place-items-center w-10 h-10 md:w-11 md:h-11"
                  style={{ background: `${w.color}22`, color: w.color }}
                  initial={{ scale: 0.3, rotate: -30, opacity: 0 }} whileInView={{ scale: 1, rotate: 0, opacity: 1 }} viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: EASE }}
                >
                  <Icon size={19} strokeWidth={1.8} />
                </motion.span>
                <p className="mt-4 font-display text-[28px] md:text-[34px] leading-none" style={{ fontWeight: 700, color: w.color, letterSpacing: '-0.03em' }}>{String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-display mt-2 text-[15px] md:text-[18px] leading-tight" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{w.title}</h3>
                <p className="mt-1 text-[12.5px] md:text-[14px] leading-snug text-[#5E5B6E]">{w.desc}</p>
              </motion.div>
            );
          })}
        </div>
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
      <Ticker className="bg-[#F5F3EE]" />
      <Products />
      <Work />
      <Categories />
      <Process />
      <WhyUs />
      <TrustedStrip />
    </div>
  );
}
