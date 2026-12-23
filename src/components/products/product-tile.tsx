import { Link } from 'react-router-dom';
import { ProductMockup } from '@/components/mockups/product-mockup';
import { CATEGORY_THEME } from '@/shared/data/category-theme';
import type { Product } from '@/shared/types/models';
import { cn } from '@/lib/utils';
import { formatINR } from '@/utils';

/** The picture area of a product: a real photo when there is one, otherwise the drawn sample. */
export function ProductPicture({ product, className }: { product: Product; className?: string }) {
  return (
    <div className={cn('overflow-hidden', className)} style={{ background: CATEGORY_THEME[product.categorySlug].ground }}>
      {product.image ? (
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <ProductMockup slug={product.slug} label={`Drawn sample of ${product.name}`} className="h-full w-full" />
      )}
    </div>
  );
}

export function ProductTile({ product }: { product: Product }) {
  return (
    <Link to={`/category/${product.categorySlug}/${product.slug}`} className="group block">
      <div className="overflow-hidden rounded-lg">
        <ProductPicture product={product} className="aspect-square transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
      </div>
      <h3 className="mt-3 text-[15px] font-semibold leading-snug text-on-surface underline-offset-4 group-hover:underline md:text-[17px]">
        {product.name}
      </h3>
      <p className="mt-0.5 text-[14px] text-on-surface-variant">
        From {formatINR(product.basePrice)} {product.unit}
      </p>
    </Link>
  );
}
