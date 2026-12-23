import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { getCategoryBySlug } from '@/shared/data/categories';
import { getProductsByCategory } from '@/shared/data/products';
import { ProductCard } from '@/components/products/product-card';
import { BUSINESS, whatsappLink } from '@/config/business';
import { CATEGORY_VISUALS } from '@/config/category-visuals';
import { PageHero } from '@/components/brand/page-hero';
import { PrintArt } from '@/components/brand/print-art';
import { CropMarks } from '@/components/motion/motion';
import { NotFound } from '@/layout/root-layout';

const EASE = [0.16, 1, 0.3, 1] as const;

// "Corporate & Office Branding" → ["Corporate &", "[Office] [Branding]"]; the bracketed words take the accent colour
function heroLines(name: string): string[] {
  const [first, rest] = name.split(' & ');
  const mark = (t: string) => t.split(' ').map((w) => `[${w}]`).join(' ');
  if (rest) return [`${first} &`, mark(rest)];
  const words = name.split(' ');
  return words.length > 1 ? [words.slice(0, -1).join(' '), mark(words[words.length - 1])] : [mark(name)];
}

export default function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [activeSubcat, setActiveSubcat] = useState<string | null>(null);

  const category = useMemo(() => getCategoryBySlug(categorySlug ?? ''), [categorySlug]);
  const allProducts = useMemo(() => getProductsByCategory(categorySlug ?? ''), [categorySlug]);
  const filtered = useMemo(
    () => (!activeSubcat ? allProducts : allProducts.filter((p) => p.subcategorySlug === activeSubcat)),
    [allProducts, activeSubcat]
  );

  if (!category) return <NotFound />;

  const v = CATEGORY_VISUALS[category.slug];
  const accent = v.bg === '#0D0C14' ? v.accent : v.bg === '#F4D64A' ? '#F4D64A' : v.bg;
  const tabs = [
    { slug: null as string | null, name: 'All', count: allProducts.length },
    ...category.subcategories
      .map((s) => ({ slug: s.slug as string | null, name: s.name, count: allProducts.filter((p) => p.subcategorySlug === s.slug).length }))
      .filter((t) => t.count > 0),
  ];

  return (
    <div className="bg-background">
      <PageHero
        eyebrow={`${allProducts.length} products`}
        title={heroLines(category.name)}
        accent={accent === '#2D24B5' ? '#4CC3F0' : accent}
        intro={category.description + '.'}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: category.name }]}
        actions={
          <>
            <a href={whatsappLink(`Hi ${BUSINESS.name}! I'd like a quote for ${category.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <MessageCircle size={18} /> Get a quote
            </a>
            <Link to="/contact" className="btn btn-ghost-dark">Send an enquiry <ArrowRight size={16} /></Link>
          </>
        }
        aside={
          <div className="crop-marks text-white/50 max-w-[460px] md:ml-auto">
            <CropMarks />
            <div className="aspect-[5/4] rounded-[22px] overflow-hidden" style={{ background: v.bg, rotate: '2deg' }}>
              {v.cover ? (
                <div className="w-full h-full p-[6%]"><img src={v.cover} alt="" className="w-full h-full object-cover rounded-xl bg-white" /></div>
              ) : (
                <PrintArt plain category={category.slug} title={category.subcategories[0]?.name ?? category.name} seed={category.slug + 'hero'} size="lg" />
              )}
            </div>
          </div>
        }
      />

      {/* ── Filter chips ── */}
      <div className="sticky top-[72px] z-30 border-b border-[#DCD8D0]" style={{ background: 'rgba(245,243,238,0.88)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)' }}>
        <LayoutGroup>
          <div className="max-w-[1320px] mx-auto px-5 md:px-12 py-3 flex gap-2 overflow-x-auto hide-scrollbar">
            {tabs.map((t) => {
              const active = activeSubcat === t.slug;
              return (
                <button
                  key={t.slug ?? 'all'}
                  onClick={() => setActiveSubcat(t.slug)}
                  className={`relative shrink-0 h-10 px-4 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 active:scale-95 ${active ? 'text-white' : 'text-[#0D0C14] hover:bg-black/5'}`}
                >
                  {active && (
                    <motion.span layoutId="chip" className="absolute inset-0 rounded-full" style={{ background: '#0D0C14' }} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                  )}
                  <span className="relative">{t.name}{t.slug === null && <span className="ml-1.5 opacity-60">{t.count}</span>}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      {/* ── Product grid ── */}
      <section className="max-w-[1320px] mx-auto px-5 md:px-12 pt-12 md:pt-16 pb-20 md:pb-28">
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.6, delay: Math.min(i * 0.05, 0.4), ease: EASE }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

    </div>
  );
}
