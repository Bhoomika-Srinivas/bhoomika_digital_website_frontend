import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import LogoIntro from '@/components/intro/logo-intro';
import { BrandPicker } from '@/components/brand/brand-picker';
import { QuoteBand } from '@/components/brand/quote-band';
import { ProductMockup } from '@/components/mockups/product-mockup';
import { CATEGORIES } from '@/shared/data/categories';
import { CATEGORY_THEME } from '@/shared/data/category-theme';
import { PRODUCTS, getProductsByCategory } from '@/shared/data/products';
import type { CategorySlug } from '@/shared/types/models';
import { cn } from '@/lib/utils';

/** The preview wall: product, category, and how much room it takes. */
const WALL: { slug: string; name: string; category: CategorySlug; span?: string }[] = [
  { slug: '3d-led-acrylic',       name: '3D LED acrylic board', category: 'signage-glow',          span: 'col-span-2 row-span-2' },
  { slug: 'letterheads',          name: 'Letterheads',          category: 'business-stationery' },
  { slug: 'round-neck-tshirts',   name: 'T-shirts',             category: 'apparel-accessories' },
  { slug: 'canopies-tents',       name: 'Canopies and tents',   category: 'exhibition-event' },
  { slug: 'frosted-glass-film',   name: 'Frosted glass film',   category: 'glass-film' },
  { slug: 'id-cards',             name: 'ID cards',             category: 'business-stationery' },
  { slug: 'danglers',             name: 'Danglers',             category: 'marketing-promotional' },
  { slug: 'inshop-branding',      name: 'Shop branding',        category: 'corporate-branding',    span: 'col-span-2 row-span-2' },
  { slug: 'promotional-caps',     name: 'Caps',                 category: 'apparel-accessories' },
  { slug: 'promotional-flag',     name: 'Promotional flags',    category: 'exhibition-event' },
  { slug: 'custom-certificates',  name: 'Certificates',         category: 'certificates-awards' },
  { slug: 'acrylic-wall-clocks',  name: 'Wall clocks',          category: 'photo-wall-decor' },
];

const PROMISES = [
  { title: 'Fast turnaround',  desc: 'We understand the speed of business. Expedited production without quality compromise.' },
  { title: 'Better materials', desc: 'Paper stocks, boards, films and fabrics chosen to suit the job, with the finish to match.' },
  { title: 'Design support',   desc: 'Send your artwork and we review it before printing. No artwork yet? Our team can create it.' },
  { title: 'Volume orders',    desc: 'Custom quotations for your quantity, specification and delivery requirements.' },
];

function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <>
      {/* Plays once and rests on the unrolled banner. */}
      <video
        ref={ref}
        autoPlay={!still}
        muted
        playsInline
        poster="/images/hero-poster.webp"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="A Bhoomika Digital banner unrolling down the side of a glass building at sunset"
        className="absolute inset-0 h-full w-full object-cover object-[54%_50%]"
      >
        <source src="/Hero_Animation.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
        className="absolute bottom-5 right-5 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-black/50 text-white hover:bg-black/70"
      >
        {playing ? <Pause size={17} /> : <Play size={17} />}
      </button>
    </>
  );
}

export default function HomePage() {
  return (
    <div className="bg-background text-on-surface">
      <LogoIntro />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#3d1a11] text-white lg:min-h-[min(860px,calc(100svh-68px))]">
        <div className="relative aspect-[5/4] sm:aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[72%]">
          <HeroVideo />
          <div className="pointer-events-none absolute inset-0 -left-0.5 bg-gradient-to-t from-[#3d1a11] from-2% to-transparent to-25% lg:bg-gradient-to-r lg:to-45%" />
        </div>
        <div className="wrap relative flex flex-col justify-center pb-14 pt-6 lg:pointer-events-none lg:min-h-[min(860px,calc(100svh-68px))] lg:py-16">
          <h1 className="display-xl">
            Print. <em className="text-accent">Brand.</em>
            <br />
            Ad. Event.
          </h1>
          <p className="mt-6 max-w-[34ch] text-[18px] leading-relaxed text-white/85 md:text-[20px]">
            Premium printing and branding solutions for businesses across India.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 lg:pointer-events-auto">
            <a href="#your-name" className="btn btn-red">See your name in print</a>
            <Link to="/products" className="btn btn-line">Browse {PRODUCTS.length} products</Link>
          </div>
        </div>
      </section>

      {/* ── Live preview ─────────────────────────────────────── */}
      <section id="your-name" className="scroll-mt-[68px]">
        <div className="wrap py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-20">
            <div>
              <h2 className="display-lg">Put your name on it.</h2>
              <p className="mt-4 max-w-[46ch] text-[18px] leading-relaxed text-on-surface-variant">
                Type your business name and choose an ink. It prints on everything below, and on every product across the site.
              </p>
            </div>
            <BrandPicker large />
          </div>

          <div className="mt-10 grid grid-flow-dense grid-cols-2 gap-2.5 md:mt-14 md:grid-cols-6 md:gap-4">
            {WALL.map((item) => (
              <Link
                key={item.slug}
                to={`/category/${item.category}/${item.slug}`}
                className={cn('group relative block aspect-square overflow-hidden rounded-lg', item.span)}
                style={{ background: CATEGORY_THEME[item.category].ground }}
              >
                <ProductMockup slug={item.slug} className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                <span className="absolute bottom-2 left-2 rounded bg-background px-2 py-1 text-[13px] font-semibold text-on-surface">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-[14px] text-on-surface-variant">
            Drawn samples. We set the final artwork with you before printing.
          </p>
        </div>
      </section>

      {/* ── Category index ───────────────────────────────────── */}
      <section className="border-t border-on-surface/15">
        <div className="wrap pb-6 pt-16 md:pt-24">
          <h2 className="display-lg">Everything we print</h2>
        </div>
        <ul>
          {CATEGORIES.map((cat) => {
            const theme = CATEGORY_THEME[cat.slug];
            return (
              <li key={cat.slug} className="border-b border-on-surface/15 first:border-t">
                <Link to={`/category/${cat.slug}`} className="group relative block overflow-hidden">
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    style={{ background: theme.ground }}
                  />
                  <span
                    className="wrap relative grid grid-cols-[1fr_auto] items-center gap-5 py-4 transition-colors duration-300 group-hover:text-[var(--on)] md:grid-cols-[1.2fr_1fr_auto] md:gap-10"
                    style={{ '--on': theme.on } as React.CSSProperties}
                  >
                    <span>
                      <span className="block font-headline-md text-[clamp(23px,3.1vw,44px)] font-bold leading-[1.1] tracking-tight">{cat.name}</span>
                      <span className="mt-1.5 block text-[15px] md:hidden">{getProductsByCategory(cat.slug).length} products</span>
                    </span>
                    <span className="hidden text-[16px] leading-relaxed md:block">
                      {cat.subcategories.slice(0, 3).map((s) => s.name).join(', ')}
                      <span className="block font-semibold">{getProductsByCategory(cat.slug).length} products</span>
                    </span>
                    <span className="flex gap-2">
                      {theme.lead.map((slug, i) => (
                        <span key={slug} className={cn('block h-[76px] w-[76px] overflow-hidden rounded-md md:h-[104px] md:w-[104px]', i > 0 && 'hidden lg:block')} style={{ background: theme.ground }}>
                          <ProductMockup slug={slug} className="h-full w-full" />
                        </span>
                      ))}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── Signage feature ──────────────────────────────────── */}
      <section className="relative mt-20 overflow-hidden bg-[#120806] text-white md:mt-28">
        <img src="/images/glow-board-night.webp" alt="A green and blue neon restaurant sign lit up at night" loading="lazy" className="aspect-[4/3] w-full object-cover md:absolute md:inset-0 md:aspect-auto md:h-full" />
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#120806] via-[#120806]/55 to-transparent md:block" />
        <div className="wrap relative flex flex-col justify-end py-12 md:min-h-[640px] md:py-16">
          <h2 className="display-lg max-w-[15ch]">Signs that work after dark.</h2>
          <p className="mt-4 max-w-[46ch] text-[18px] leading-relaxed text-white/85">
            3D LED acrylic letters, backlit glow boards, night glow signs and arch gates, made for shops, restaurants and events.
          </p>
          <Link to="/category/signage-glow" className="btn btn-line mt-7 self-start">
            See signage <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </section>

      {/* ── Why us ───────────────────────────────────────────── */}
      <section className="bg-secondary text-white">
        <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="lg:order-2">
            <h2 className="display-lg">Built for serious brands</h2>
            <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {PROMISES.map((p) => (
                <div key={p.title}>
                  <dt className="display-md">{p.title}</dt>
                  <dd className="mt-2 text-[16px] leading-relaxed text-white/85">{p.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            src="/images/large-format-printer.webp"
            alt="A large-format printer producing a colourful poster in a workshop"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-lg object-cover lg:aspect-[4/5]"
          />
        </div>
      </section>

      <QuoteBand />
    </div>
  );
}
