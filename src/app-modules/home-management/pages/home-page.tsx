import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Upload, CreditCard, Flag, Shirt, Image as ImageIcon, Award, Megaphone, Store, Lightbulb, BookOpen, Tent, Palette, Printer, Wrench, Eye, Zap, Gem, PenTool, Boxes } from 'lucide-react';
import { motion } from 'motion/react';
import LogoIntro from '@/components/intro/logo-intro';
import { WorkGallery } from '@/components/brand/work-gallery';
import { ProductRows } from '@/components/products/product-rows';
import { Ticker } from '@/components/brand/ticker';
import { CategoryTile } from '@/components/brand/category-tile';
import { CATEGORIES } from '@/shared/data/categories';
import { TrustedStrip } from '@/components/brand/trusted-strip';
import { Reveal, Stagger, StaggerItem, WordReveal } from '@/components/motion/motion';

const EASE = [0.16, 1, 0.3, 1] as const;

// ── Data ──────────────────────────────────────────────────────────────────────

const FLOATERS = [
  { Icon: CreditCard, label: 'Visiting cards', left: '6%',  top: '8%',  dur: '19s', delay: '0s' },
  { Icon: Flag,       label: 'Flags',          left: '38%', top: '4%',  dur: '23s', delay: '-6s' },
  { Icon: Store,      label: 'Shop boards',    left: '70%', top: '10%', dur: '21s', delay: '-3s' },
  { Icon: Megaphone,  label: 'Hoardings',      left: '86%', top: '36%', dur: '25s', delay: '-9s' },
  { Icon: Shirt,      label: 'T-shirts',       left: '4%',  top: '46%', dur: '22s', delay: '-12s' },
  { Icon: ImageIcon,  label: 'Flex banners',   left: '50%', top: '52%', dur: '24s', delay: '-4s' },
  { Icon: Award,      label: 'Awards',         left: '24%', top: '78%', dur: '20s', delay: '-8s' },
  { Icon: Lightbulb,  label: 'Glow signs',     left: '76%', top: '82%', dur: '26s', delay: '-2s' },
  { Icon: BookOpen,   label: 'Brochures',      left: '60%', top: '28%', dur: '18s', delay: '-11s' },
  { Icon: Tent,       label: 'Canopies',       left: '14%', top: '92%', dur: '23s', delay: '-5s' },
];

const STEPS = [
  { icon: Upload,  title: 'Send your idea', desc: 'A file, a sketch or a WhatsApp message is enough.', pic: '/photos/7414268.webp' },
  { icon: Palette, title: 'We design it',   desc: 'Sizes, colours and material set, with a proof for you.', pic: '/business-stationery-cover.webp' },
  { icon: Printer, title: 'We print it',    desc: 'On our own machines, a single card to a full shopfront.', pic: '/work/on-the-press.webp' },
  { icon: Wrench,  title: 'We fit it',      desc: 'Our team puts up hoardings, boards and signs on site.', pic: '/photos/41012956.webp' },
  { icon: Eye,     title: 'People see it',  desc: 'Your brand, out in the world and getting noticed.', pic: '/hero-building.webp' },
];

const WHY = [
  { icon: Zap,     title: 'Fast turnaround',   desc: 'Quick jobs without cutting corners.' },
  { icon: Gem,     title: 'Quality materials', desc: 'Stocks, inks and finishes picked for where it will be used.' },
  { icon: PenTool, title: 'Design support',    desc: 'We tidy your files or design from scratch.' },
  { icon: Boxes,   title: 'Volume orders',     desc: 'Custom quotes for bulk runs, branches and events.' },
];

// ── Sections ──────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section data-nav="dark" className="relative overflow-hidden text-white flex flex-col md:block md:h-[56.25vw] md:max-h-[100svh] md:min-h-[540px]" style={{ background: '#0D0C14' }}>
      {/* The whole banner animation, not cropped: on phones it sits under the
          top bar at its own shape; on larger screens it fills the hero at its
          own shape. Its still frame shows at once while the video loads. */}
      <div
        className="hero-video relative w-full aspect-video mt-[60px] md:mt-0 md:aspect-auto md:absolute md:inset-y-0 md:right-0 md:left-auto md:w-[90%]"
        aria-hidden="true"
        style={{ backgroundImage: 'url(/hero-poster.webp)', backgroundSize: 'cover', backgroundPosition: '50% 50%' }}
      >
        <video
          autoPlay muted loop playsInline poster="/hero-poster.webp"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/Hero_Animation.mp4" type="video/mp4" />
        </video>
        {/* Phone: a short black fade at the bottom of the video into the text */}
        <div className="md:hidden absolute inset-x-0 bottom-0 h-1/4 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(13,12,20,0) 0%, #0D0C14 100%)' }} />
      </div>

      {/* Larger screens: black fade on the left behind the text */}
      <div className="hidden md:block absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(90deg, rgba(13,12,20,0.92) 0%, rgba(13,12,20,0.7) 26%, rgba(13,12,20,0.15) 50%, rgba(13,12,20,0) 62%), linear-gradient(180deg, rgba(13,12,20,0.45) 0%, rgba(13,12,20,0) 16%)' }} />

      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-4 pb-10 md:pt-0 md:pb-0 md:h-full md:flex md:items-center">
        <div className="md:max-w-[30rem]">
          <h1 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(30px, 4.4vw, 64px)', lineHeight: 0.94, letterSpacing: '-0.04em' }}>
            <WordReveal lines={['Print.', '[Brand.]', 'Stand out.']} accent="#C9C3E6" delay={0.1} />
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
    <section data-nav="dark" className="cat-stage relative overflow-hidden text-white">
      {/* Slow drifting colour behind the cards, so they float on top */}
      <div className="cat-blob cat-blob-a" aria-hidden="true" />
      <div className="cat-blob cat-blob-b" aria-hidden="true" />
      <div className="cat-blob cat-blob-c" aria-hidden="true" />
      <div className="cat-sweep" aria-hidden="true" />
      {/* The things the shop prints, drifting slowly behind the cards */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: -1 }} aria-hidden="true">
        {FLOATERS.map(({ Icon, label, left, top, dur, delay }, i) => (
          <span key={i} className="cat-floater absolute flex items-center gap-1.5 text-white/30" style={{ left, top, animationDuration: dur, animationDelay: delay }}>
            <Icon size={22} strokeWidth={1.4} />
            <span className="hidden sm:inline text-[11px] tracking-[0.14em] uppercase">{label}</span>
          </span>
        ))}
      </div>
      <div className="cat-grain" aria-hidden="true" />

      <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-8 md:pt-14 pb-10 md:pb-16">
        <div className="flex flex-row items-end justify-between gap-4 mb-5 md:mb-8">
          <div>
            <h2 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['Everything', 'your brand [prints.]']} accent="#C9C3E6" />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <Link to="/products" className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] md:text-[14px] font-semibold text-white underline underline-offset-4 decoration-white/30 hover:decoration-white">All products <ArrowRight size={14} /></Link>
          </Reveal>
        </div>

        <Stagger className="grid grid-cols-3 md:grid-cols-3 xl:grid-cols-5 gap-2 md:gap-4">
          {CATEGORIES.map((cat, i) => {
            // The first one is twice as wide on the widest screens: 2+1+1+1 | 1+1+1+1+1
            const span = i === 0 ? 'xl:col-span-2' : '';
            return (
              <StaggerItem key={cat.slug} className={span}>
                <CategoryTile cat={cat} floating compact tall="md:h-[280px]" />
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
    <section className="relative overflow-hidden text-[#0D0C14] pt-6 md:pt-10 pb-8 md:pb-12" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1920px] mx-auto px-3 md:px-8 lg:px-10">
        <div className="px-2 md:px-0 flex flex-row items-end justify-between gap-4 mb-5 md:mb-8">
          <h2 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.045em' }}>
            <WordReveal inView lines={['Work that', '[speaks.]']} accent="#8E4A6A" />
          </h2>
          <Link to="/solutions" className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] md:text-[14px] font-semibold text-[#0D0C14] underline underline-offset-4 decoration-[#0D0C14]/25 hover:decoration-[#0D0C14]">Full portfolio <ArrowRight size={14} /></Link>
        </div>
        <WorkGallery />
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="relative overflow-hidden bg-[#ECE8E0]">
      <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-8 md:py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div>
            <h2 className="font-display text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['From file', 'to [finish.]']} accent="#8E4A6A" />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-[14px] md:text-[15px] leading-relaxed text-[#5E5B6E]">
              One team from the first sketch to the day it goes up. No chasing a designer, a printer and a fitter.
            </p>
          </Reveal>
        </div>

        {/* A row on every screen: phones swipe sideways through the steps */}
        <div className="relative mt-6 md:mt-10 -mx-5 md:mx-0">
          <div className="overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar px-5 md:px-0">
            <ol className="relative grid grid-flow-col auto-cols-[68%] sm:auto-cols-[42%] md:grid-flow-row md:auto-cols-auto md:grid-cols-5 gap-4 md:gap-5 pb-1">
              {/* The line that draws itself through the steps */}
              <motion.span
                aria-hidden="true"
                className="absolute left-0 right-0 top-[22px] h-[2px] origin-left bg-[#2E3347]"
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.8, ease: EASE }}
              />
              {STEPS.map((st, i) => {
                const Icon = st.icon;
                return (
                  <motion.li
                    key={st.title}
                    className="relative snap-start"
                    initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: 0.25 + i * 0.22, ease: EASE }}
                  >
                    <motion.span
                      className="relative z-10 grid place-items-center w-11 h-11 bg-[#0D0C14] text-white"
                      initial={{ scale: 0.4, rotate: -20 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.35 + i * 0.22, ease: EASE }}
                    >
                      <Icon size={18} strokeWidth={1.8} />
                    </motion.span>
                    <p className="mt-3 md:mt-4 text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#6B6880]">Step 0{i + 1}</p>
                    <h3 className="font-display mt-1 text-[16px] md:text-[18px] text-[#0D0C14]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{st.title}</h3>
                    <p className="mt-1 text-[12.5px] md:text-[13px] leading-snug text-[#5E5B6E] min-h-[2.6em]">{st.desc}</p>
                    <div className="mt-3 w-full aspect-[16/10] overflow-hidden bg-[#DCD8D0]">
                      <img src={st.pic} alt="" loading="lazy" className="w-full h-full object-cover ken-burns" style={{ animationDelay: `${i * -3}s` }} />
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="relative overflow-hidden pt-6 md:pt-10 pb-10 md:pb-14 text-[#0D0C14]" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 flex flex-row items-end justify-between gap-4 mb-5 md:mb-8">
        <div>
          <h2 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Fresh off', 'the [line.]']} accent="#8E4A6A" />
          </h2>
        </div>
        <Reveal delay={0.2}>
          <Link to="/products" className="inline-flex items-center gap-1.5 text-[13px] md:text-[14px] font-semibold text-[#0D0C14] underline underline-offset-4 decoration-[#0D0C14]/25 hover:decoration-[#0D0C14]">All products <ArrowRight size={14} /></Link>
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
    <section data-nav="dark" className="cat-stage relative overflow-hidden text-white">
      <div className="cat-blob cat-blob-a" aria-hidden="true" />
      <div className="cat-blob cat-blob-b" aria-hidden="true" />
      <div className="cat-grain" aria-hidden="true" />
      <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-8 md:py-12">
        <div className="flex flex-row items-end justify-between gap-4">
          <h2 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Built for brands', 'that [mean] [it.]']} accent="#C9C3E6" />
          </h2>
          <Link to="/about" className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] md:text-[14px] font-semibold text-white underline underline-offset-4 decoration-white/30 hover:decoration-white">Our story <ArrowRight size={14} /></Link>
        </div>
        <ul className="mt-5 md:mt-7 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-3 md:gap-6">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            return (
              <motion.li
                key={w.title}
                className="flex items-start gap-2.5"
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              >
                <span className="grid place-items-center w-8 h-8 shrink-0 bg-white/12 text-white" style={{ background: 'rgba(255,255,255,0.12)' }}>
                  <Icon size={15} strokeWidth={1.8} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] md:text-[15px] font-semibold leading-tight">{w.title}</span>
                  <span className="hidden md:block mt-0.5 text-[12.5px] leading-snug text-white/65">{w.desc}</span>
                </span>
              </motion.li>
            );
          })}
        </ul>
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
