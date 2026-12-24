import { CATEGORIES } from '@/shared/data/categories';
import { PageHero } from '@/components/brand/page-hero';
import { CategoryTile } from '@/components/brand/category-tile';
import { Stagger, StaggerItem } from '@/components/motion/motion';
import { ChooseYourPath } from '@/components/brand/choose-your-path';

// Light, muted shades that take turns on the cards
const TINTS = ['#DCE8F1', '#E0ECDA', '#F3E5D0', '#EFE8C8'];

export default function ProductsPage() {
  return (
    <div style={{ background: '#F5F3EE' }}>
      <PageHero
        eyebrow="All categories"
        image="/photos/41025123-wide.webp"
        title={['Everything', 'we [print.]']}
        intro="From business stationery to large-format signage."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
        accent="#FFFFFF"
      />

      <section className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-8 md:pt-12 pb-12 md:pb-16">
        <Stagger className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {CATEGORIES.map((cat, i) => (
            <StaggerItem key={cat.slug} className="flex flex-col">
              <CategoryTile cat={cat} tint={TINTS[i % TINTS.length]} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <ChooseYourPath />
    </div>
  );
}
