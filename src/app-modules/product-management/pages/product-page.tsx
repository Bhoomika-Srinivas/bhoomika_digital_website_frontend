import { useId, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, MessageCircle } from 'lucide-react';
import { BrandPicker } from '@/components/brand/brand-picker';
import { ProductPicture, ProductTile } from '@/components/products/product-tile';
import { SITE, whatsappLink } from '@/config/site';
import { NotFound } from '@/layout/not-found';
import { getCategoryBySlug } from '@/shared/data/categories';
import { getProductBySlug, getProductsByCategory } from '@/shared/data/products';
import type { Category, Product } from '@/shared/types/models';
import { useBrand } from '@/store/brand-store';
import { formatINR } from '@/utils';

function Choice({ label, values, value, onChange }: { label: string; values: string[]; value: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <fieldset>
      <legend className="mb-2.5 text-[15px] font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {values.map((v) => (
          <label key={v} className="cursor-pointer">
            <input type="radio" name={id} checked={v === value} onChange={() => onChange(v)} className="peer sr-only" />
            <span className="flex min-h-11 items-center rounded-md border-[1.5px] border-on-surface/25 bg-white px-4 text-[15px] font-medium hover:border-on-surface peer-checked:border-on-surface peer-checked:bg-on-surface peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-destructive">
              {v}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ProductDetails({ product, category }: { product: Product; category: Category }) {
  const { options } = product;
  const brand = useBrand((s) => s.name).trim();

  const groups: [string, string[]][] = [
    ['Size', options.sizes ?? []],
    ['Material', options.materials ?? []],
    ['Finish', options.finishes ?? []],
    ['Print position', options.printPositions ?? []],
    ['Colour', options.colors ?? []],
    ...Object.entries(options.variants ?? {}),
  ];
  const choices = groups.filter(([, values]) => values.length > 0);

  const [picked, setPicked] = useState<Record<string, string>>(() =>
    Object.fromEntries(choices.map(([label, values]) => [label, values[0]]))
  );
  const [quantity, setQuantity] = useState(String(options.quantities[0] ?? 1));
  const [note, setNote] = useState('');

  const lines = [
    'Hi Bhoomika Digital, I would like a quote.\n',
    `Product: ${product.name}`,
    ...choices.map(([label]) => `${label}: ${picked[label]}`),
    `Quantity: ${quantity}`,
  ];
  if (brand) lines.push(`Business name: ${brand}`);
  if (note.trim()) lines.push(`Notes: ${note.trim()}`);
  const message = lines.join('\n');

  const related = getProductsByCategory(category.slug).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="wrap pb-20 pt-6 md:pt-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[15px] text-on-surface-variant">
        <Link to="/products" className="underline-offset-4 hover:underline">Products</Link>
        <ChevronRight size={14} aria-hidden />
        <Link to={`/category/${category.slug}`} className="underline-offset-4 hover:underline">{category.name}</Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-[92px] lg:self-start">
          <ProductPicture product={product} className="aspect-square rounded-lg lg:max-h-[calc(100svh-250px)] lg:w-full" />
          <BrandPicker className="mt-6" />
        </div>

        <div>
          <h1 className="display-lg">{product.name}</h1>
          <p className="mt-4 max-w-[54ch] text-[18px] leading-relaxed text-on-surface-variant">{product.description}</p>
          <p className="mt-5 text-[18px]">
            From <strong>{formatINR(product.basePrice)}</strong> {product.unit}. Your quotation depends on the options you choose.
          </p>

          <div className="mt-9 space-y-7">
            {choices.map(([label, values]) => (
              <Choice key={label} label={label} values={values} value={picked[label]} onChange={(v) => setPicked((prev) => ({ ...prev, [label]: v }))} />
            ))}
            <Choice label="Quantity" values={options.quantities.map(String)} value={quantity} onChange={setQuantity} />
            <div>
              <label htmlFor="quote-note" className="mb-2.5 block text-[15px] font-semibold">Anything else? (optional)</label>
              <textarea
                id="quote-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)}
                placeholder="Deadline, delivery place, exact quantity"
                className="w-full rounded-md border-[1.5px] border-on-surface/25 bg-white px-4 py-3 text-[16px] placeholder:text-on-surface-variant"
              />
            </div>
          </div>

          <div className="mt-8 border-t border-on-surface/15 pt-7">
            <div className="flex flex-wrap gap-3">
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-red grow sm:grow-0">
                <MessageCircle size={18} aria-hidden /> Request quote on WhatsApp
              </a>
              <a href={`tel:${SITE.phones[0].tel}`} className="btn btn-line grow sm:grow-0">Call {SITE.phones[0].label}</a>
            </div>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-on-surface-variant">
              WhatsApp opens with your choices filled in. Attach your artwork in the chat, or ask our design team to create it.
            </p>
          </div>
        </div>
      </div>

      <section className="mt-20 md:mt-28">
        <h2 className="display-md mb-6">More in {category.name}</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5">
          {related.map((p) => <ProductTile key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}

export default function ProductPage() {
  const { categorySlug = '', productSlug = '' } = useParams<{ categorySlug: string; productSlug: string }>();
  const category = getCategoryBySlug(categorySlug);
  const product = getProductBySlug(productSlug, categorySlug);
  if (!product || !category) return <NotFound />;

  // The key resets the chosen options when moving between products.
  return <ProductDetails key={product.id} product={product} category={category} />;
}
