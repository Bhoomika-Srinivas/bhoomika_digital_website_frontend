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
    <Link to={`/category/${cat.slug}`} className="group lift relative block overflow-hidden h-full" style={{ background: v.bg, color: v.ink }}>
      <div className={`relative ${wide ? 'aspect-[16/11]' : 'aspect-[3/4]'} md:aspect-auto ${tall}`}>
        {pic ? (
          <div className="absolute inset-x-0 top-0 bottom-[24%] md:bottom-[84px] overflow-hidden bg-white">
            <img src={pic} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
          </div>
        ) : (
          <div className="absolute inset-x-0 top-0 bottom-[24%] md:bottom-[84px] grid place-items-center text-center px-4" style={{ background: 'rgba(13,12,20,0.045)' }}>
            <div>
              <Icon size={40} strokeWidth={1.3} className="mx-auto" style={{ color: v.accent }} aria-hidden="true" />
              <p className="mt-3 text-[11px] md:text-[13px] leading-snug" style={{ opacity: 0.7 }}>
                {cat.subcategories.slice(0, 3).map((s) => s.name).join(' · ')}
              </p>
            </div>
          </div>
        )}
        <div className="absolute left-0 right-0 bottom-0 p-3.5 md:p-6 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-[14px] md:text-[22px]" style={{ fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              {cat.name}
            </h3>
          </div>
          <span className="hidden md:grid shrink-0 place-items-center w-12 h-12 transition-transform duration-500 group-hover:rotate-45"
            style={{ background: 'rgba(255,255,255,0.92)', color: '#0D0C14' }}>
            <ArrowUpRight size={20} />
          </span>
        </div>
      </div>
    </Link>
  );
}
