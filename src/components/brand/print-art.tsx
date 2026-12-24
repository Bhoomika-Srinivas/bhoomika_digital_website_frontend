import { visualFor } from '@/config/category-visuals';
import { photoFor } from '@/config/product-photos';
import { cn } from '@/lib/utils';

// Product visual: the product's picture when there is one, otherwise a plain
// tile in the category's colour with its icon. The name sits under the card.

interface PrintArtProps {
  category: string;
  title: string;
  seed: string;
  className?: string;
  size?: 'sm' | 'lg';
  /** Kept for older callers; the plain tile is now the only fallback. */
  plain?: boolean;
}

export function PrintArt({ category, title, seed, className, size = 'sm' }: PrintArtProps) {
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
    <div className={cn('relative w-full h-full grid place-items-center', className)} style={{ background: v.bg, color: v.accent }} role="img" aria-label={title}>
      <Icon size={size === 'lg' ? 52 : 40} strokeWidth={1.3} aria-hidden="true" />
    </div>
  );
}
