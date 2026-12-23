import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatINR } from '@/utils';
import { FEATURES } from '@/config/features';
import { PrintArt } from '@/components/brand/print-art';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  className?: string;
}

// Product tile: a real photo when the product has one, otherwise a plain
// tile in the category's colour with a line about the product.
export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Link to={`/category/${product.categorySlug}/${product.slug}`} className={cn('group block', className)}>
      <div className="lift relative aspect-[4/5] rounded-[20px] overflow-hidden bg-white">
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
        ) : (
          <PrintArt category={product.categorySlug} title={product.name} seed={product.slug} detail={product.description} />
        )}
        <span className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full bg-white text-[#0D0C14] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <div className="pt-4 px-0.5">
        <h3 className="font-display text-[15px] md:text-[17px] text-[#0D0C14] leading-tight" style={{ fontWeight: 700, letterSpacing: '-0.01em' }}>
          {product.name}
        </h3>
        {FEATURES.shop ? (
          <p className="mt-1 text-[13px] text-[#5E5B6E]">
            Starting at <span className="font-semibold text-[#0D0C14]">{formatINR(product.basePrice)}</span>
          </p>
        ) : (
          <p className="mt-1 text-[13px] text-[#5E5B6E]">
            Custom sizes &amp; finishes · <span className="font-semibold text-[#D4007E]">Get a quote</span>
          </p>
        )}
      </div>
    </Link>
  );
}
