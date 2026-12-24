import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PrintArt } from '@/components/brand/print-art';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  className?: string;
}

// Product tile: the product's picture (or a plain tile in the category's
// colour) and its name. The whole card is the link.
export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Link to={`/category/${product.categorySlug}/${product.slug}`} className={cn('group block', className)}>
   <div className="lift relative aspect-square overflow-hidden bg-white">
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
        ) : (
          <PrintArt category={product.categorySlug} title={product.name} seed={product.slug} />
        )}
        <span className="absolute top-3 right-3 grid place-items-center w-9 h-9 bg-white text-[#0D0C14] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <div className="pt-2.5 md:pt-3 px-0.5">
        <h3 className="font-display text-[15px] md:text-[17px] text-[#0D0C14] leading-tight" style={{ fontWeight: 700, letterSpacing: '-0.01em' }}>
          {product.name}
        </h3>
      </div>
    </Link>
  );
}
