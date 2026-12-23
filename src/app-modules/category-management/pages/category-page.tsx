import { useMemo, useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { getCategoryBySlug } from '@/shared/data/categories';
import { getProductsByCategory } from '@/shared/data/products';
import { ProductCard } from '@/components/products/product-card';
import { cn } from '@/lib/utils';
import { BUSINESS, whatsappLink } from '@/config/business';

// Single landscape hero image per category
const CATEGORY_HERO: Record<string, string> = {
  'business-stationery':   '/business-stationery-cover.webp',
  'marketing-promotional': '/marketing-promotional-cover.webp',
  'certificates-awards':   '/certificates-awards-cover.webp',
  'corporate-branding':    '/corporate-branding-cover.webp',
};

function getHeroImage(slug: string): string {
  return CATEGORY_HERO[slug] ?? `https://loremflickr.com/1280/480/print,brand,business,product?lock=${slug.length + 500}`;
}

export default function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [activeSubcat, setActiveSubcat] = useState<string | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [tabsSticky, setTabsSticky] = useState(false);

  const category = useMemo(() => getCategoryBySlug(categorySlug ?? ''), [categorySlug]);
  const allProducts = useMemo(() => getProductsByCategory(categorySlug ?? ''), [categorySlug]);
  const filtered = useMemo(
    () => (!activeSubcat ? allProducts : allProducts.filter((p) => p.subcategorySlug === activeSubcat)),
    [allProducts, activeSubcat]
  );

  const heroImage = useMemo(() => getHeroImage(categorySlug ?? ''), [categorySlug]);

  // Sticky tab bar detection
  useEffect(() => {
    const sentinel = tabsRef.current;
    if (!sentinel) return;
    const obs = new IntersectionObserver(
      ([entry]) => setTabsSticky(!entry.isIntersecting),
      { rootMargin: '-69px 0px 0px 0px', threshold: 0 }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, []);

  if (!category) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-6">
        <h1 className="text-2xl font-bold text-on-surface">Category not found</h1>
        <Link to="/" className="text-sm font-semibold text-primary hover:underline underline-offset-4">
          Return home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">

      {/* ── Category hero — navy left + cover image right ────────── */}
      <div
        className="relative overflow-hidden"
        style={{ background: '#682c1d', minHeight: '320px' }}
      >
        {/* Right: category cover image, fades left into navy */}
        <motion.div
          className="absolute inset-y-0 right-0 w-full md:w-[60%]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <img loading="lazy"
            src={heroImage}
            alt={category.name}
            className="w-full h-full object-cover object-center"
          />
          {/* Phones: the text sits over the photo, so darken it evenly */}
          <div className="absolute inset-0 md:hidden" style={{ background: 'rgba(104,44,29,0.72)' }} />
          {/* Left-edge fade: blends image into the brand background */}
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background: 'linear-gradient(to right, #682c1d 0%, rgba(104,44,29,0.88) 22%, rgba(104,44,29,0.45) 48%, rgba(104,44,29,0.08) 72%, transparent 88%)',
            }}
          />
        </motion.div>

        {/* Left: text content */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-16 py-16 md:py-20 min-h-[320px] flex flex-col justify-end">
          <div className="w-full md:w-[52%]">
            <motion.nav
              className="flex items-center gap-1.5 mb-4"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link to="/" className="text-xs text-white/50 hover:text-white/85 transition-colors">Home</Link>
              <ChevronRight size={11} className="text-white/35" />
              <Link to="/products" className="text-xs text-white/50 hover:text-white/85 transition-colors">Products</Link>
              <ChevronRight size={11} className="text-white/35" />
              <span className="text-xs text-white/85 font-medium">{category.name}</span>
            </motion.nav>

            <motion.h1
              className="text-white font-bold tracking-tight leading-tight mb-3"
              style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(28px, 4vw, 52px)' }}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {category.name}
            </motion.h1>

            <motion.div
              className="flex flex-col sm:flex-row sm:items-center gap-4"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
            >
              <p className="text-white/60 text-sm max-w-sm">{category.description}</p>
              <Link
                to="/contact"
                className="shrink-0 inline-flex items-center h-9 px-5 text-xs font-semibold rounded-full transition-opacity hover:opacity-90"
                style={{ background: '#ec2c24', color: '#fff' }}
              >
                Get a Quote
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Sub-category tab bar ──────────────────────────────────── */}
      <div ref={tabsRef} />
      <div
        className={cn(
          'border-b border-soft-separator/60 bg-background transition-shadow duration-200 z-40',
          tabsSticky ? 'sticky top-[68px] shadow-[0_2px_12px_rgba(0,0,0,0.06)]' : ''
        )}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-16">
          <div className="flex items-center gap-0 overflow-x-auto hide-scrollbar">
            <button
              onClick={() => setActiveSubcat(null)}
              className={cn(
                'flex-shrink-0 h-12 px-5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap',
                activeSubcat === null
                  ? 'border-primary text-primary font-semibold'
                  : 'border-transparent text-on-surface-variant hover:text-primary'
              )}
            >
              All Products
              <span className="ml-2 text-xs text-on-surface-variant/75">({allProducts.length})</span>
            </button>
            {category.subcategories.map((sub) => {
              const count = allProducts.filter((p) => p.subcategorySlug === sub.slug).length;
              if (count === 0) return null;
              return (
                <button
                  key={sub.slug}
                  onClick={() => setActiveSubcat(sub.slug)}
                  className={cn(
                    'flex-shrink-0 h-12 px-5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap',
                    activeSubcat === sub.slug
                      ? 'border-primary text-primary font-semibold'
                      : 'border-transparent text-on-surface-variant hover:text-primary'
                  )}
                >
                  {sub.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Product grid ──────────────────────────────────────────── */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-16 py-12">

        {activeSubcat && (
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-semibold text-on-surface">
              {category.subcategories.find((s) => s.slug === activeSubcat)?.name}
              <span className="ml-2 text-sm font-normal text-on-surface-variant/75">({filtered.length})</span>
            </h2>
            <button
              onClick={() => setActiveSubcat(null)}
              className="text-xs text-on-surface-variant/75 hover:text-primary transition-colors underline underline-offset-2"
            >
              Clear
            </button>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-center">
            <p className="text-lg font-semibold text-on-surface">No products here yet</p>
            <p className="text-sm text-on-surface-variant/75">Check back soon or browse another type.</p>
            <button
              onClick={() => setActiveSubcat(null)}
              className="mt-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              Show all
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.3), ease: [0.25, 0.1, 0.25, 1] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}

        {/* ── Enquiry strip ── */}
        <div className="mt-16 md:mt-20 rounded-2xl bg-surface-container-low border border-soft-separator/60 px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-headline-sm text-[22px] md:text-headline-sm text-primary mb-1">Need a size or finish that isn't listed?</h2>
            <p className="text-body-sm text-on-surface-variant">Tell us what you have in mind and we'll suggest the right material, finish and price.</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={whatsappLink(`Hi ${BUSINESS.name}! I'd like a quote for ${category.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center h-11 px-6 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              style={{ background: '#ec2c24' }}
            >
              WhatsApp Us
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center h-11 px-6 rounded-full text-sm font-semibold text-primary border border-primary/40 hover:bg-primary/5 transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
