import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PrintArt } from '@/components/brand/print-art';
import { CATEGORY_VISUALS } from '@/config/category-visuals';
import type { Category } from '@/shared/types/models';

// Coloured category tile used on the home page and the products page:
// the category's photo (or a designed print sheet), its name and a round arrow.

export function CategoryTile({ cat, wide = false, tall = 'md:h-[420px]' }: { cat: Category; wide?: boolean; tall?: string }) {
  const v = CATEGORY_VISUALS[cat.slug];
  return (
    <Link to={`/category/${cat.slug}`} className="group lift relative block overflow-hidden rounded-[20px] md:rounded-[24px] h-full" style={{ background: v.bg, color: v.ink }}>
      <div className={`relative ${wide ? 'aspect-[16/11]' : 'aspect-[3/4]'} md:aspect-auto ${tall}`}>
        {v.cover ? (
          <div className="absolute inset-0 p-[7%] pb-[42%] md:pb-[120px]">
            <div className="w-full h-full rounded-xl overflow-hidden bg-white">
              <img src={v.cover} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]" />
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 pb-[26%] md:pb-[100px]">
            <PrintArt category={cat.slug} title={cat.subcategories[0]?.name ?? cat.name} seed={cat.slug} />
          </div>
        )}
        <div className="absolute left-0 right-0 bottom-0 p-3.5 md:p-6 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] md:text-[11px] font-bold tracking-[0.16em] uppercase opacity-70">{cat.subcategories.length} products</p>
            <h3 className="font-display mt-1 md:mt-1.5 text-[14px] md:text-[24px]" style={{ fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              {cat.name}
            </h3>
          </div>
          <span className="hidden md:grid shrink-0 place-items-center w-12 h-12 rounded-full transition-transform duration-500 group-hover:rotate-45"
            style={{ background: v.accent, color: v.accent === '#FFDE00' ? '#0D0C14' : '#fff' }}>
            <ArrowUpRight size={20} />
          </span>
        </div>
      </div>
    </Link>
  );
}
