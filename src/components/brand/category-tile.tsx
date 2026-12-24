import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categoryPicture } from '@/config/product-photos';
import { CATEGORY_VISUALS } from '@/config/category-visuals';
import type { Category } from '@/shared/types/models';

// Coloured category tile used on the home page and the products page:
// the category's photo (or one of its product photos), its name and a round arrow.
// A category with no picture lists a few of the things it covers.

export function CategoryTile({ cat, wide = false, tall = 'md:h-[340px]', floating = false, compact = false, tint = '#FFFFFF' }: { cat: Category; wide?: boolean; tall?: string; floating?: boolean; compact?: boolean; tint?: string }) {
  const v = CATEGORY_VISUALS[cat.slug];
  const pic = categoryPicture(cat.slug);
  const Icon = v.icon;
  // Home: a photo-led card, the name over a dark fade, a line that grows on hover
  if (floating && pic) {
    return (
      <Link
        to={`/category/${cat.slug}`}
        className="group cat-float cat-tilt relative block overflow-hidden h-full transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ background: v.bg }}
      >
        <div className={`relative ${compact ? 'aspect-[4/5]' : 'aspect-[3/4]'} md:aspect-auto ${tall}`}>
          <img src={pic} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover saturate-[1.15] contrast-[1.05] transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]" />
          <span className="absolute inset-0" style={{ background: 'linear-gradient(0deg, rgba(13,12,20,0.88) 0%, rgba(13,12,20,0.35) 38%, rgba(13,12,20,0) 62%)' }} />
          <div className="absolute left-0 right-0 bottom-0 p-2 md:p-4 text-white">
            <span className="block h-[2px] w-5 md:w-8 bg-white/80 transition-[width] duration-500 group-hover:w-14 md:group-hover:w-20" />
            <div className="mt-1.5 md:mt-2.5 flex items-end justify-between gap-2">
              <h3 className="font-display text-[11px] leading-tight md:text-[17px]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{cat.name}</h3>
              <ArrowUpRight size={16} className="hidden md:block shrink-0 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/category/${cat.slug}`}
      className={`group relative block overflow-hidden h-full transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 ${floating ? 'cat-float cat-tilt' : 'lift'}`}
      style={{ background: tint, color: '#0D0C14' }}
    >
      <div className={`relative ${compact ? 'aspect-[4/5]' : wide ? 'aspect-[16/11]' : 'aspect-[3/4]'} md:aspect-auto ${tall}`}>
        {pic ? (
          <div className="absolute inset-x-0 top-0 bottom-[28%] md:bottom-[60px] overflow-hidden" style={{ background: v.bg }}>
            <img src={pic} alt="" loading="lazy" className="w-full h-full object-cover saturate-[1.15] contrast-[1.05] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
          </div>
        ) : (
          <div className="absolute inset-x-0 top-0 bottom-[28%] md:bottom-[60px] grid place-items-center text-center px-4" style={{ background: v.bg }}>
            <div>
              <Icon size={40} strokeWidth={1.3} className="mx-auto" style={{ color: v.accent }} aria-hidden="true" />
              <p className="mt-3 text-[11px] md:text-[13px] leading-snug" style={{ opacity: 0.7 }}>
                {cat.subcategories.slice(0, 3).map((s) => s.name).join(' · ')}
              </p>
            </div>
          </div>
        )}
        <div className="absolute left-0 right-0 bottom-0 h-[28%] md:h-[60px] px-2 md:px-5 flex items-center justify-between gap-3" style={{ background: tint }}>
          <div className="min-w-0">
            <h3 className="font-display text-[11px] leading-tight md:text-[16px]" style={{ fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              {cat.name}
            </h3>
          </div>
          <span className="hidden md:grid shrink-0 place-items-center w-8 h-8 border border-[#DCD8D0] text-[#0D0C14] transition-colors duration-300 group-hover:bg-[#0D0C14] group-hover:text-white group-hover:border-[#0D0C14]">
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}
