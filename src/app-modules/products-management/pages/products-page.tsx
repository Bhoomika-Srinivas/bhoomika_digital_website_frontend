import { Link } from 'react-router-dom';
import { CATEGORIES } from '@/shared/data/categories';
import { PageHero } from '@/components/brand/page-hero';
import { CategoryTile } from '@/components/brand/category-tile';
import { Stagger, StaggerItem } from '@/components/motion/motion';

export default function ProductsPage() {
  const total = CATEGORIES.reduce((n, c) => n + c.subcategories.length, 0);

  return (
    <div style={{ background: '#F5F3EE' }}>
      <PageHero
        eyebrow="All categories"
        image="/marketing-promotional-cover.webp"
        title={['Everything', 'we [print.]']}
        intro={`${total} products across ${CATEGORIES.length} categories, from business stationery to large-format signage.`}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
        accent="#D8B85C"
      />

      <section className="max-w-[1320px] mx-auto px-5 md:px-12 pt-8 md:pt-12 pb-16 md:pb-24">
        <Stagger className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {CATEGORIES.map((cat) => (
            <StaggerItem key={cat.slug} className="flex flex-col">
              <CategoryTile cat={cat} />
              <ul className="hidden sm:flex flex-wrap gap-1.5 mt-4">
                {cat.subcategories.slice(0, 5).map((s) => (
                  <li key={s.slug}>
                    <Link to={`/category/${cat.slug}/${s.slug}`}
                      className="inline-block text-[12px] font-semibold px-3 py-1.5 bg-white border border-[#DCD8D0] text-[#0D0C14] hover:bg-[#0D0C14] hover:text-white hover:border-[#0D0C14] transition-colors duration-300">
                      {s.name}
                    </Link>
                  </li>
                ))}
                {cat.subcategories.length > 5 && (
                  <li className="text-[12px] font-semibold px-2 py-1.5 text-[#5E5B6E]">+{cat.subcategories.length - 5} more</li>
                )}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

    </div>
  );
}
