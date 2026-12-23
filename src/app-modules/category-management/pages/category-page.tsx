import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { BrandPicker } from '@/components/brand/brand-picker';
import { QuoteBand } from '@/components/brand/quote-band';
import { ProductMockup } from '@/components/mockups/product-mockup';
import { ProductTile } from '@/components/products/product-tile';
import { NotFound } from '@/layout/not-found';
import { CATEGORIES, getCategoryBySlug } from '@/shared/data/categories';
import { CATEGORY_THEME } from '@/shared/data/category-theme';
import { getProductsByCategory } from '@/shared/data/products';
import { cn } from '@/lib/utils';

export default function CategoryPage() {
  const { categorySlug = '' } = useParams<{ categorySlug: string }>();
  const category = getCategoryBySlug(categorySlug);
  if (!category) return <NotFound />;

  const products = getProductsByCategory(category.slug);
  const theme = CATEGORY_THEME[category.slug];
  const next = CATEGORIES[(CATEGORIES.indexOf(category) + 1) % CATEGORIES.length];
  const nextTheme = CATEGORY_THEME[next.slug];

  return (
    <div>
      <header style={{ background: theme.ground, color: theme.on }}>
        <div className="wrap grid items-center gap-8 pb-10 pt-8 lg:grid-cols-[1.1fr_1fr] lg:py-12">
          <div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[15px]">
              <Link to="/products" className="underline-offset-4 hover:underline">Products</Link>
              <ChevronRight size={14} aria-hidden />
              <span aria-current="page">{category.name}</span>
            </nav>
            <h1 className="display-xl mt-6">{category.name}</h1>
            <p className="mt-5 max-w-[40ch] text-[18px] leading-relaxed md:text-[20px]">{category.description}.</p>
          </div>
          <div className="grid grid-cols-3">
            {theme.lead.map((slug, i) => (
              <ProductMockup key={slug} slug={slug} className={cn('w-full', i === 1 && 'lg:translate-y-8')} />
            ))}
          </div>
        </div>
      </header>

      <div className="wrap py-12 md:py-16">
        <BrandPicker className="mb-12 max-w-[760px]" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:gap-x-5 md:gap-y-12 lg:grid-cols-4">
          {products.map((p) => <ProductTile key={p.id} product={p} />)}
        </div>
      </div>

      <Link to={`/category/${next.slug}`} className="group block" style={{ background: nextTheme.ground, color: nextTheme.on }}>
        <div className="wrap flex items-center justify-between gap-6 py-6">
          <span>
            <span className="block text-[15px]">Next category</span>
            <span className="display-lg block">{next.name}</span>
          </span>
          <ArrowRight size={36} aria-hidden className="shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
        </div>
      </Link>

      <QuoteBand />
    </div>
  );
}
