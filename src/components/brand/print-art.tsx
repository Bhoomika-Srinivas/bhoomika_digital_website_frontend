import { visualFor } from '@/config/category-visuals';
import { photoFor } from '@/config/product-photos';
import { cn } from '@/lib/utils';

// Product visual: the real picture when there is one, otherwise a plain tile
// in the category's colour with the product's name. No fake paper, no marks.

interface PrintArtProps {
  category: string;
  title: string;
  seed: string;
  className?: string;
  size?: 'sm' | 'lg';
  /** Kept for older callers; the plain tile is now the only fallback. */
  plain?: boolean;
  /** Shown in place of the title when the name already sits under the tile. */
  detail?: string;
}

export function PrintArt({ category, title, seed, className, size = 'sm', detail }: PrintArtProps) {
  const photo = photoFor(seed);
  const v = visualFor(category);
  if (photo) {
    return (
      <div className={cn('relative w-full h-full overflow-hidden bg-white', className)}>
        <img src={photo} alt={title} loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
      </div>
    );
  }
  const Icon = v.icon;
  return (
    <div className={cn('relative w-full h-full overflow-hidden flex flex-col justify-between', size === 'lg' ? 'p-7 md:p-9' : 'p-5 md:p-6', className)}
      style={{ background: v.bg, color: v.ink }}>
      <Icon size={size === 'lg' ? 30 : 24} strokeWidth={1.6} style={{ opacity: 0.85 }} aria-hidden="true" />
      {detail ? (
        <p className="text-[13px] md:text-[15px] leading-snug" style={{ opacity: 0.8 }}>{detail}</p>
      ) : (
        <div>
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase" style={{ opacity: 0.6 }}>{v.short}</p>
          <p className="font-display mt-2" style={{ fontWeight: 700, fontSize: size === 'lg' ? 'clamp(24px, 2.4vw, 32px)' : 'clamp(18px, 1.8vw, 24px)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
            {title}
          </p>
        </div>
      )}
    </div>
  );
}
