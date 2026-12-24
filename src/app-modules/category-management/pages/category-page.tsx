import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { Check, SlidersHorizontal } from 'lucide-react';
import { getCategoryBySlug } from '@/shared/data/categories';
import { getProductsByCategory } from '@/shared/data/products';
import { ProductCard } from '@/components/products/product-card';
import { CATEGORY_VISUALS } from '@/config/category-visuals';
import { PageHero } from '@/components/brand/page-hero';
import { categoryPicture, photoFor } from '@/config/product-photos';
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
  const [filterOpen, setFilterOpen] = useState(false);

  const category = useMemo(() => getCategoryBySlug(categorySlug ?? ''), [categorySlug]);
  // Products with a real picture come first, so the page opens on actual work
  const allProducts = useMemo(
    () => [...getProductsByCategory(categorySlug ?? '')].sort((a, b) => Number(Boolean(photoFor(b.slug))) - Number(Boolean(photoFor(a.slug)))),
    [categorySlug],
  );
  const filtered = useMemo(
    () => (!activeSubcat ? allProducts : allProducts.filter((p) => p.subcategorySlug === activeSubcat)),
    [allProducts, activeSubcat]
  );

  if (!category) return <NotFound />;

  const v = CATEGORY_VISUALS[category.slug];
  const accent = v.bg === '#0D0C14' ? v.accent : v.bg === '#D8B85C' ? '#D8B85C' : v.bg;
  const tabs = [
    { slug: null as string | null, name: 'All', count: allProducts.length },
    ...category.subcategories
      .map((s) => ({ slug: s.slug as string | null, name: s.name, count: allProducts.filter((p) => p.subcategorySlug === s.slug).length }))
      .filter((t) => t.count > 0),
  ];

  return (
    <div className="bg-background">
      <PageHero
        eyebrow="Products"
        image={categoryPicture(category.slug)}
        title={heroLines(category.name)}
        accent={accent === '#3A3480' ? '#5FA9C4' : accent}
        intro={category.description + '.'}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: category.name }]}
      />

      {/* ── Filter chips ── */}
      {/* Phone: one slim bar with a filter button that opens the list */}
      <div className="md:hidden sticky top-[60px] z-30 border-b border-[#DCD8D0]" style={{ background: 'rgba(245,243,238,0.95)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)' }}>
        <div className="px-5 h-12 flex items-center justify-between gap-3">
          <p className="text-[13px] text-[#5E5B6E] truncate">Showing <span className="font-semibold text-[#0D0C14]">{tabs.find((t) => t.slug === activeSubcat)?.name ?? 'All'}</span></p>
          <button onClick={() => setFilterOpen((o) => !o)} aria-expanded={filterOpen}
            className="shrink-0 inline-flex items-center gap-2 h-9 px-3 text-[13px] font-semibold text-[#0D0C14] bg-white" style={{ border: '1px solid #DCD8D0' }}>
            <SlidersHorizontal size={15} /> Filter
          </button>
        </div>
        <AnimatePresence>
          {filterOpen && (
            <motion.ul
              className="absolute left-0 right-0 top-full bg-white max-h-[60vh] overflow-y-auto"
              style={{ borderBottom: '1px solid #DCD8D0', boxShadow: '0 20px 30px -20px rgba(13,12,20,0.3)' }}
              initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}
            >
              {tabs.map((t) => (
                <li key={t.slug ?? 'all'}>
                  <button onClick={() => { setActiveSubcat(t.slug); setFilterOpen(false); }}
                    className={`w-full flex items-center justify-between px-5 py-3 text-[14px] text-left ${activeSubcat === t.slug ? 'font-semibold text-[#0D0C14] bg-[#F5F3EE]' : 'text-[#3D3A4C]'}`}
                    style={{ borderTop: '1px solid #EFECE6' }}>
                    {t.name}
                    {activeSubcat === t.slug && <Check size={16} style={{ color: '#B23A6E' }} />}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* Larger screens: the filters sit in a row right above the grid */}
      <div className="hidden md:block sticky top-[72px] z-30 border-b border-[#DCD8D0]" style={{ background: 'rgba(245,243,238,0.88)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)' }}>
        <LayoutGroup>
          <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-3 flex gap-2 overflow-x-auto hide-scrollbar">
            {tabs.map((t) => {
              const active = activeSubcat === t.slug;
              return (
                <button
                  key={t.slug ?? 'all'}
                  onClick={() => setActiveSubcat(t.slug)}
                  className={`relative shrink-0 h-10 px-4  text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 active:scale-95 ${active ? 'text-white' : 'text-[#0D0C14] hover:bg-black/5'}`}
                >
                  {active && (
                    <motion.span layoutId="chip" className="absolute inset-0" style={{ background: '#0D0C14' }} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                  )}
                  <span className="relative">{t.name}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      {/* ── Product grid ── */}
      <section className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-5 md:pt-10 pb-14 md:pb-16">
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-3 md:gap-x-6 gap-y-6 md:gap-y-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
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
