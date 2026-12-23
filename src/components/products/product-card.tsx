import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { formatINR } from '@/utils';
import { FEATURES } from '@/config/features';
import { getProductImage } from '@/shared/data/product-images';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const imageSrc = product.image ?? getProductImage(product.slug);

  return (
    <Link
      to={`/category/${product.categorySlug}/${product.slug}`}
      className={cn('group flex flex-col', className)}
    >
      {/* Display case — light gray, image floats inside */}
      <div className="relative bg-white border border-soft-separator/70 rounded-2xl overflow-hidden aspect-square flex items-center justify-center p-6 group-hover:border-outline group-hover:shadow-[0_10px_32px_rgba(104,44,29,0.12)] transition-all duration-300">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-[1.04] transition-transform duration-400 ease-out"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 w-full h-full">
            {/* Placeholder grid */}
            <div className="grid grid-cols-3 gap-1.5 opacity-[0.12]">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="w-8 h-8 bg-primary/40 rounded" />
              ))}
            </div>
            <p className="text-xs font-medium text-on-surface-variant text-center leading-snug max-w-[80%]">
              {product.name}
            </p>
          </div>
        )}
      </div>

      {/* Label */}
      <div className="pt-4 pb-2 text-center px-1">
        <h3 className="font-semibold text-[15px] text-on-surface leading-snug mb-1 group-hover:text-primary transition-colors duration-200">
          {product.name}
        </h3>
        {FEATURES.shop ? (
          <p className="text-[13px] text-on-surface-variant">
            Starting at{' '}
            <span className="font-medium text-on-surface">{formatINR(product.basePrice)}</span>
          </p>
        ) : (
          <p className="text-[13px] text-on-surface-variant">
            Custom sizes &amp; finishes · <span className="font-medium text-primary">Get a quote</span>
          </p>
        )}
      </div>
    </Link>
  );
}
