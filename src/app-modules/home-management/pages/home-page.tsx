import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Upload, Palette, Printer, PackageCheck, Zap, Gem, PenTool, Boxes } from 'lucide-react';
import { motion } from 'motion/react';
import LogoIntro from '@/components/intro/logo-intro';
import { WorkGallery } from '@/components/brand/work-gallery';
import { ProductRows } from '@/components/products/product-rows';
import { Ticker } from '@/components/brand/ticker';
import { CategoryTile } from '@/components/brand/category-tile';
import { CATEGORIES } from '@/shared/data/categories';
import { BUSINESS } from '@/config/business';
import { Eyebrow, Reveal, Stagger, StaggerItem, WordReveal } from '@/components/motion/motion';

const EASE = [0.16, 1, 0.3, 1] as const;

// ── Data ──────────────────────────────────────────────────────────────────────

const STEPS = [
  { icon: Upload,       color: '#5FA9C4', title: 'Send your idea',  desc: 'Share a file, a sketch or just a WhatsApp message with what you need.' },
  { icon: Palette,      color: '#B23A6E', title: 'We set it up',    desc: 'We check sizes, colours and material, and send you a proof to approve.' },
  { icon: Printer,      color: '#D8B85C', title: 'Press time',      desc: 'Your job runs on our machines, from a single card to a full shopfront.' },
  { icon: PackageCheck, color: '#ffffff', title: 'Ready to go',     desc: 'Finished, packed and ready for pickup, delivery or installation.' },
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
    <section className="relative overflow-hidden text-white" style={{ background: '#0D0C14' }}>
      {/* The banner animation runs full bleed on the right and fades into the page behind the text */}
      <motion.div
        className="hero-video relative w-full aspect-[4/3] md:absolute md:inset-y-0 md:right-0 md:w-[66%] md:aspect-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE }}
        aria-hidden="true"
      >
        <video
          autoPlay muted loop playsInline poster="/hero-poster.webp"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 30%' }}
        >
          <source src="/Hero_Animation.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Soft fade from the dark hero into the light page below */}
      <div className="absolute inset-x-0 bottom-0 h-16 md:h-24 pointer-events-none z-[5]" style={{ background: 'linear-gradient(180deg, rgba(245,243,238,0) 0%, #F5F3EE 100%)' }} />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 md:px-12 -mt-16 md:mt-0 pb-20 md:pt-[150px] md:pb-[150px] md:min-h-[720px] flex items-center">
        <div className="md:max-w-[34rem]">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <Eyebrow dark>Print · Branding · Signage · {BUSINESS.city}</Eyebrow>
          </motion.div>

          <h1 className="font-display mt-6" style={{ fontWeight: 700, fontSize: 'clamp(34px, 5.4vw, 80px)', lineHeight: 0.92, letterSpacing: '-0.045em' }}>
            <WordReveal lines={['Print.', '[Brand.]', 'Stand out.']} accent="#5FA9C4" delay={0.1} />
          </h1>

          <motion.p
            className="mt-5 md:mt-6 text-[15px] md:text-[18px] leading-relaxed text-white/70 max-w-[30rem]"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
          >
            Cards, banners, glow boards and everything in between, printed with colour that pops off the page.
          </motion.p>

          <motion.div
            className="mt-7 md:mt-8 flex flex-wrap gap-2.5 md:gap-3"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
          >
            <Link to="/contact" className="btn btn-primary">Get a custom quote <ArrowRight size={17} /></Link>
            <Link to="/solutions" className="btn btn-ghost-dark">See our work</Link>
          </motion.div>

          <motion.ul
            className="mt-7 md:mt-9 flex flex-wrap gap-x-5 gap-y-2 text-[12px] md:text-[13px] text-white/60"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }}
          >
            <li className="inline-flex items-center gap-2"><MessageCircle size={15} /> Quotes on WhatsApp</li>
            <li className="inline-flex items-center gap-2"><PenTool size={15} /> Design help included</li>
            <li className="inline-flex items-center gap-2"><Boxes size={15} /> One card to bulk runs</li>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="max-w-[1320px] mx-auto px-5 md:px-12 pt-12 md:pt-24 pb-14 md:pb-28">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 md:mb-16">
        <div>
          <Reveal><Eyebrow>Categories</Eyebrow></Reveal>
          <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(25px, 3.6vw, 52px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={['Everything', 'your brand [prints.]']} accent="#B23A6E" />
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

function Work() {
  return (
    <section className="relative overflow-hidden text-[#0D0C14] pt-14 md:pt-20 pb-6 md:pb-8" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1320px] mx-auto px-3 md:px-12">
        <div className="px-2 md:px-0 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-7 md:mb-14">
          <div>
            <Reveal><Eyebrow>Our work</Eyebrow></Reveal>
            <h2 className="font-display mt-5" style={{ fontWeight: 700, fontSize: 'clamp(25px, 3.8vw, 56px)', lineHeight: 0.92, letterSpacing: '-0.045em' }}>
              <WordReveal inView lines={['Work that', '[speaks.]']} accent="#B23A6E" />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-5 text-[#5E5B6E] text-[16px] md:text-[18px] max-w-md">From visiting cards to building-size banners, printed in our own shop.</p>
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
    <section className="max-w-[1320px] mx-auto px-5 md:px-12 py-12 md:py-28">
      <div className="max-w-3xl">
        <Reveal><Eyebrow>How it works</Eyebrow></Reveal>
        <h2 className="font-display mt-5 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(25px, 3.6vw, 52px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
          <WordReveal inView lines={['From file', 'to [finish.]']} accent="#3A3480" />
        </h2>
      </div>

      <Stagger className="mt-8 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-7 md:gap-8">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          return (
            <StaggerItem key={s.title}>
              <div className="border-t border-[#DCD8D0] pt-4 md:pt-6">
                <div className="flex items-center gap-3 text-[#0D0C14]">
                  <Icon size={18} strokeWidth={1.8} />
                  <p className="text-[11px] md:text-[12px] font-medium tracking-[0.16em] uppercase text-[#5E5B6E]">Step 0{i + 1}</p>
                </div>
                <h3 className="font-display mt-3 md:mt-4 text-[17px] md:text-[22px] text-[#0D0C14]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{s.title}</h3>
                <p className="mt-1.5 md:mt-2 text-[13px] md:text-[15px] leading-relaxed text-[#5E5B6E]">{s.desc}</p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}

function Products() {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-14 pb-12 md:pb-24 text-[#0D0C14]" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1320px] mx-auto px-5 md:px-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-7 md:mb-12">
        <div>
          <Reveal><Eyebrow>Our products</Eyebrow></Reveal>
          <h2 className="font-display mt-5" style={{ fontWeight: 700, fontSize: 'clamp(25px, 3.6vw, 52px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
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
    <section className="py-12 md:py-28 text-[#0D0C14]" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1320px] mx-auto px-5 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <Reveal><Eyebrow>Why us</Eyebrow></Reveal>
            <h2 className="font-display mt-5" style={{ fontWeight: 700, fontSize: 'clamp(25px, 3.6vw, 52px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['Built for brands', 'that [mean] [it.]']} accent="#3A3480" />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <Link to="/about" className="btn btn-ghost">Our story <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
        <Stagger className="mt-8 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {WHY.map((w) => {
            const Icon = w.icon;
            return (
              <StaggerItem key={w.title}>
                <div className="lift h-full p-4 md:p-7 bg-white" style={{ border: '1px solid #E2DED6' }}>
                  <Icon size={20} strokeWidth={1.8} style={{ color: '#B23A6E' }} />
                  <h3 className="font-display mt-3 md:mt-5 text-[16px] md:text-[20px] leading-tight" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{w.title}</h3>
                  <p className="mt-1.5 md:mt-2 text-[13px] md:text-[15px] leading-relaxed text-[#5E5B6E]">{w.desc}</p>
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
      <Ticker className="bg-[#F5F3EE]" />
      <Products />
      <Work />
      <Categories />
      <Process />
      <WhyUs />
    </div>
  );
}
