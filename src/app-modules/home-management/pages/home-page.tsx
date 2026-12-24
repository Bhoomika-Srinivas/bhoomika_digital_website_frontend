import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle, Upload, Palette, Printer, Wrench, Eye, PenTool, Boxes } from 'lucide-react';
import { motion } from 'motion/react';
import LogoIntro from '@/components/intro/logo-intro';
import { WorkGallery } from '@/components/brand/work-gallery';
import { ProductRows } from '@/components/products/product-rows';
import { Ticker } from '@/components/brand/ticker';
import { categoryPicture } from '@/config/product-photos';
import { CATEGORIES } from '@/shared/data/categories';
import { BrandsStrip } from '@/components/brand/brands-strip';
import { Reveal, WordReveal } from '@/components/motion/motion';

const EASE = [0.16, 1, 0.3, 1] as const;

// ── Data ──────────────────────────────────────────────────────────────────────

const STEPS = [
  { icon: Upload,  title: 'Send your idea', desc: 'A file, a sketch or a WhatsApp message is enough.', pic: '/photos/7414268.webp' },
  { icon: Palette, title: 'We design it',   desc: 'Sizes, colours and material set, with a proof for you.', pic: '/work/envelopes.webp' },
  { icon: Printer, title: 'We print it',    desc: 'On our own machines, a single poster to a full shopfront.', pic: '/work/on-the-press.webp' },
  { icon: Wrench,  title: 'We fit it',      desc: 'Our team puts up hoardings, boards and signs on site.', pic: '/photos/41012956.webp' },
  { icon: Eye,     title: 'People see it',  desc: 'Your brand, out in the world and getting noticed.', pic: '/hero-building.webp' },
];

// ── Sections ──────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      data-nav="dark" data-nav-clear
      // Phones: as tall as the video and the text under it. Larger screens: at least one
      // full screen, and taller when the video needs it, so the whole video shows with black under it.
      className="hero-stage relative overflow-hidden text-white flex flex-col md:justify-center"
      style={{ background: '#0D0C14' }}
    >
      {/* The banner animation, never cropped. On phones it sits right under the top bar at its
          own shape, with the text straight after it; on larger screens it fills the hero at its own shape.
          Its still frame shows at once while the video loads. */}
      <div
        className="hero-video relative w-full mt-[60px] aspect-video md:absolute md:mt-0 md:left-auto md:top-0 md:right-0 md:w-[90%]"
        aria-hidden="true"
        style={{ backgroundImage: 'url(/hero-poster.webp)', backgroundSize: 'cover', backgroundPosition: '50% 50%' }}
      >
        <video
          autoPlay muted loop playsInline poster="/hero-poster.webp"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/Hero_Animation.mp4" type="video/mp4" />
        </video>
        {/* Larger screens: the video's lower edge fades into the black below it */}
        <div className="hidden md:block absolute inset-x-0 bottom-0 h-1/3 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(13,12,20,0) 0%, #0D0C14 100%)' }} />
        {/* Phone: the whole video at its own shape, fading into the black below and on the left */}
        <div className="md:hidden absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(0deg, #0D0C14 0%, rgba(13,12,20,0) 32%), linear-gradient(90deg, rgba(13,12,20,0.55) 0%, rgba(13,12,20,0) 28%), linear-gradient(180deg, rgba(13,12,20,0.5) 0%, rgba(13,12,20,0) 16%)' }} />
      </div>

      {/* Larger screens: black fade on the left behind the text */}
      <div className="hidden md:block absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(90deg, rgba(13,12,20,0.92) 0%, rgba(13,12,20,0.7) 26%, rgba(13,12,20,0.15) 50%, rgba(13,12,20,0) 62%), linear-gradient(180deg, rgba(13,12,20,0.45) 0%, rgba(13,12,20,0) 16%)' }} />

      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 -mt-6 pb-8 md:mt-0 md:py-24">
        <div className="md:max-w-[30rem]">
          <h1 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(30px, 4.4vw, 64px)', lineHeight: 0.94, letterSpacing: '-0.04em' }}>
            <WordReveal lines={['Design.', '[Print.]', 'Ad.', 'Event.']} accent="#FFFFFF" delay={0.1} />
          </h1>

          <motion.p
            className="mt-3.5 md:mt-5 text-[13.5px] md:text-[16px] leading-relaxed text-white/75 max-w-[26rem]"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
          >
            Banners, hoardings, glow boards and everything in between, printed with colour that pops off the page.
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
            <li className="inline-flex items-center gap-1.5"><Boxes size={13} /> One piece to bulk runs</li>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="relative overflow-hidden text-[#0D0C14] pb-8 md:pb-12" style={{ background: '#F5F3EE' }}>
      <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-6 md:pt-10">
        <div className="flex flex-row items-end justify-between gap-4 mb-5 md:mb-8">
          <div>
            <h2 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['Everything', 'your brand [prints.]']} accent="#0D0C14" />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <Link to="/products" className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] md:text-[14px] font-semibold text-[#0D0C14] underline underline-offset-4 decoration-[#0D0C14]/30 hover:decoration-[#0D0C14]">All products <ArrowRight size={14} /></Link>
          </Reveal>
        </div>
      </div>

      {/* Tall photos with the name underneath, in a slowly moving row */}
      <Reveal y={0}>
        <div className="marquee overflow-hidden">
          <div className="marquee-track" style={{ ['--marquee-speed' as string]: '70s' }}>
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0" aria-hidden={k === 1}>
                {CATEGORIES.map((cat) => {
                  const pic = categoryPicture(cat.slug);
                  return (
                    <li key={cat.slug} className="shrink-0 w-[150px] md:w-[220px] xl:w-[250px] mr-2.5 md:mr-4">
                      <Link to={`/category/${cat.slug}`} className="group block" tabIndex={k === 1 ? -1 : undefined}>
                        <div className="aspect-[3/4] overflow-hidden bg-[#E4E1DA]">
                          {pic && <img src={pic} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]" />}
                        </div>
                        <span className="block mt-2.5 h-px w-6 bg-[#0D0C14] transition-[width] duration-500 group-hover:w-14" />
                        <span className="mt-2 flex items-start justify-between gap-2">
                          <span className="font-display text-[13px] md:text-[16px] leading-tight text-[#0D0C14]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{cat.name}</span>
                          <ArrowUpRight size={15} className="hidden md:block shrink-0 mt-0.5 text-[#0D0C14] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Work() {
  return (
    <section className="relative overflow-hidden text-[#0D0C14] pt-6 md:pt-10 pb-8 md:pb-12" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1920px] mx-auto px-3 md:px-8 lg:px-10">
        <div className="px-2 md:px-0 flex flex-row items-end justify-between gap-4 mb-5 md:mb-8">
          <h2 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.045em' }}>
            <WordReveal inView lines={['Work that', '[speaks.]']} accent="#0D0C14" />
          </h2>
          <Link to="/solutions" className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] md:text-[14px] font-semibold text-[#0D0C14] underline underline-offset-4 decoration-[#0D0C14]/25 hover:decoration-[#0D0C14]">Full portfolio <ArrowRight size={14} /></Link>
        </div>
        <WorkGallery />
      </div>
    </section>
  );
}

// Where each step sits, as a percentage of the drawing's width and height
const DESK_PTS: [number, number][] = [[10, 36], [30, 64], [50, 36], [70, 64], [90, 36]];
const PHONE_PTS: [number, number][] = [[10, 33], [30, 67], [50, 33], [70, 67], [90, 33]];

function ZigZag({ className, height, size, points, textSide }: {
  className: string; height: number; size: number; points: [number, number][]; textSide: (i: number) => 'above' | 'below';
}) {
  // One step at a time: step 1 pops in with its photo, then the line runs to step 2, and so on
  const STEP_GAP = 0.55;
  return (
    <motion.div className={`relative ${className}`} style={{ height }} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      {/* Each piece of line draws in right after the step it starts from, then a dashed line keeps flowing along it */}
      {points.slice(0, -1).map(([x1, y1], i) => {
        const [x2, y2] = points[i + 1];
        return (
          <motion.div
            key={i}
            className="absolute inset-0 pointer-events-none"
            variants={{
              hidden: { clipPath: `inset(0 ${100 - x1}% 0 ${x1}%)` },
              show: { clipPath: `inset(0 ${100 - x2}% 0 ${x1}%)`, transition: { delay: 0.2 + i * STEP_GAP + 0.3, duration: 0.25, ease: 'linear' } },
            }}
            aria-hidden="true"
          >
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D9D5CC" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0D0C14" strokeWidth="2" vectorEffect="non-scaling-stroke" className="flow-dash" />
            </svg>
          </motion.div>
        );
      })}

      <ol>
        {STEPS.map((st, i) => {
          const Icon = st.icon;
          const [x, y] = points[i];
          const above = textSide(i) === 'above';
          const text = (
            <div className={`text-center px-0.5 md:px-2 py-1 ${above ? 'mb-1.5 md:mb-2.5' : 'mt-1.5 md:mt-2.5'}`} style={{ background: '#F5F3EE' }}>
              <p className="text-[8.5px] md:text-[10.5px] font-semibold tracking-[0.14em] md:tracking-[0.18em] uppercase text-[#8A879A]">Step 0{i + 1}</p>
              <h3 className="font-display mt-0.5 text-[11.5px] md:text-[17px] text-[#0D0C14] leading-tight" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{st.title}</h3>
              <p className="hidden md:block mt-1 text-[12.5px] leading-snug text-[#5E5B6E]">{st.desc}</p>
            </div>
          );
          return (
            <li
              key={st.title}
              className="absolute w-[22%] md:w-[19%]"
              style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-50%, ${above ? 'calc(-100% + ' + size / 2 + 'px)' : -size / 2 + 'px'})` }}
            >
            <motion.div
              className="flex flex-col items-center"
              variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1, transition: { delay: 0.2 + i * STEP_GAP, duration: 0.35, ease: EASE } } }}
            >
              {above && text}
              <span className="step-float relative" style={{ animationDelay: `${i * -0.8}s` }}>
                <span className="is-round block overflow-hidden bg-[#DCD8D0]" style={{ width: size, height: size, boxShadow: '0 0 0 3px #F5F3EE, 0 0 0 4px #0D0C14, 0 14px 30px -14px rgba(13,12,20,0.45)' }}>
                  <img src={st.pic} alt="" loading="lazy" className="w-full h-full object-cover" />
                </span>
                <span className="absolute -right-1 -bottom-1 grid place-items-center w-5 h-5 md:w-7 md:h-7 bg-[#0D0C14] text-white">
                  <Icon size={11} strokeWidth={2} />
                </span>
              </span>
              {!above && text}
            </motion.div>
            </li>
          );
        })}
      </ol>
    </motion.div>
  );
}

function Process() {
  return (
    <section className="relative overflow-hidden bg-[#F5F3EE] border-t border-[#E4E1DA]">
      <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-8 md:py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div>
            <h2 className="font-display text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={['From file', 'to [finish.]']} accent="#0D0C14" />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-[14px] md:text-[15px] leading-relaxed text-[#5E5B6E]">
              One team from the first sketch to the day it goes up. No chasing a designer, a printer and a fitter.
            </p>
          </Reveal>
        </div>

        {/* Desktop: all five steps on one screen, joined by a zigzag line */}
        <ZigZag className="hidden md:block mt-6" height={380} size={96} points={DESK_PTS} textSide={(i) => (i % 2 ? 'below' : 'above')} />
        {/* Phones: the same up-and-down zigzag, all five steps across one screen */}
        <ZigZag className="md:hidden mt-4" height={290} size={54} points={PHONE_PTS} textSide={(i) => (i % 2 ? 'below' : 'above')} />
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
            <WordReveal inView lines={['Fresh off', 'the [line.]']} accent="#0D0C14" />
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
      <BrandsStrip />
    </div>
  );
}
