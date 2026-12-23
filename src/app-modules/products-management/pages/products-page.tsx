import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { BrandPicker } from '@/components/brand/brand-picker';
import { QuoteBand } from '@/components/brand/quote-band';
import { ProductTile } from '@/components/products/product-tile';
import { CATEGORIES } from '@/shared/data/categories';
import { PRODUCTS } from '@/shared/data/products';

export default function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';

  const groups = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return CATEGORIES.map((category) => ({
      category,
      products: PRODUCTS.filter((p) => {
        if (p.categorySlug !== category.slug) return false;
        const text = `${p.name} ${p.description} ${category.name}`.toLowerCase();
        return words.every((w) => text.includes(w));
      }),
    })).filter((g) => g.products.length > 0);
  }, [query]);

  const count = groups.reduce((n, g) => n + g.products.length, 0);
  const setQuery = (q: string) => setParams(q ? { q } : {}, { replace: true, preventScrollReset: true });

  return (
    <div>
      <header className="wrap pb-10 pt-14 md:pt-20">
        <h1 className="display-xl">Everything we print</h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <label htmlFor="product-search" className="block text-[15px] font-semibold">Search {PRODUCTS.length} products</label>
            <div className="relative mt-2">
              <Search size={20} aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input
                id="product-search"
                autoFocus={params.has('search')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try banner, menu or T-shirt"
                className="h-14 w-full rounded-lg border-[1.5px] border-on-surface/40 bg-white pl-12 pr-12 text-[17px] placeholder:text-on-surface-variant"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-1 top-1/2 grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center">
                  <X size={18} />
                </button>
              )}
            </div>
          </div>
          <BrandPicker />
        </div>
      </header>

      {!query && (
        <nav aria-label="Categories" className="sticky top-[68px] z-30 border-y border-on-surface/15 bg-background">
          <div className="wrap hide-scrollbar flex gap-6 overflow-x-auto">
            {CATEGORIES.map((c) => (
              <a key={c.slug} href={`#${c.slug}`} className="flex min-h-12 shrink-0 items-center text-[15px] lg:text-[14px] font-semibold underline-offset-4 hover:underline">
                {c.name}
              </a>
            ))}
          </div>
        </nav>
      )}

      <div className="wrap pb-24">
        <p role="status" className={query ? 'pb-2 text-[16px] text-on-surface-variant' : 'sr-only'}>
          {count} {count === 1 ? 'product' : 'products'}{query && ` for “${query}”`}
        </p>
        {count === 0 && (
          <p className="max-w-[48ch] py-16 text-[18px] leading-relaxed">
            Nothing matches that search. We print more than we list, so <Link to="/contact" className="font-semibold underline underline-offset-4">ask us about it</Link>.
          </p>
        )}
        {groups.map(({ category, products }) => (
          <section key={category.slug} id={category.slug} className="scroll-mt-[120px] pt-14 md:pt-20">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
              <h2 className="display-lg">{category.name}</h2>
              <Link to={`/category/${category.slug}`} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold underline-offset-4 hover:underline">
                Open category <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:gap-x-5 lg:grid-cols-4 xl:grid-cols-5">
              {products.map((p) => <ProductTile key={p.id} product={p} />)}
            </div>
          </section>
        ))}
      </div>

      <QuoteBand title="Can’t find what you need?" />
    </div>
  );
}
