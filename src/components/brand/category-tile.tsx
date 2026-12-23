import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categoryPicture } from '@/config/product-photos';
import { CATEGORY_VISUALS } from '@/config/category-visuals';
import type { Category } from '@/shared/types/models';

// Coloured category tile used on the home page and the products page:
// the category's photo (or one of its product photos), its name and a round arrow.
// A category with no picture lists a few of the things it covers.

export function CategoryTile({ cat, wide = false, tall = 'md:h-[420px]' }: { cat: Category; wide?: boolean; tall?: string }) {
  const v = CATEGORY_VISUALS[cat.slug];
  const pic = categoryPicture(cat.slug);
  const Icon = v.icon;
  return (
    <Link to={`/category/${cat.slug}`} className="group lift relative block overflow-hidden rounded-[20px] md:rounded-[24px] h-full" style={{ background: v.bg, color: v.ink }}>
      <div className={`relative ${wide ? 'aspect-[16/11]' : 'aspect-[3/4]'} md:aspect-auto ${tall}`}>
        {pic ? (
          <div className="absolute inset-0 p-[7%] pb-[42%] md:pb-[120px]">
            <div className="w-full h-full rounded-xl overflow-hidden bg-white">
              <img src={pic} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]" />
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 p-4 md:p-7 pb-[42%] md:pb-[120px] flex flex-col">
            <Icon size={24} strokeWidth={1.6} className="shrink-0" style={{ color: v.accent }} aria-hidden="true" />
            <ul className="mt-auto space-y-1 md:space-y-1.5">
              {cat.subcategories.slice(0, 4).map((s, i) => (
                <li key={s.slug} className={`font-display text-[12px] md:text-[19px] leading-tight ${i > 2 ? 'hidden md:block' : ''}`} style={{ fontWeight: 600, letterSpacing: '-0.01em', opacity: 0.85 }}>
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="absolute left-0 right-0 bottom-0 p-3.5 md:p-6 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] md:text-[11px] font-medium tracking-[0.16em] uppercase opacity-70">{cat.subcategories.length} products</p>
            <h3 className="font-display mt-1 md:mt-1.5 text-[14px] md:text-[24px]" style={{ fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              {cat.name}
            </h3>
          </div>
          <span className="hidden md:grid shrink-0 place-items-center w-12 h-12 rounded-full transition-transform duration-500 group-hover:rotate-45"
            style={{ background: 'rgba(255,255,255,0.92)', color: '#0D0C14' }}>
            <ArrowUpRight size={20} />
          </span>
        </div>
      </div>
    </Link>
  );
}
