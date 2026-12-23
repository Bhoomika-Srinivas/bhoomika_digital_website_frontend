import { useId } from 'react';
import { DEFAULT_BRAND, INKS, MAX_BRAND_LENGTH, useBrand } from '@/store/brand-store';
import { cn } from '@/lib/utils';

/** Name field and ink swatches that reprint every mockup on the site. */
export function BrandPicker({ large = false, className }: { large?: boolean; className?: string }) {
  const id = useId();
  const { name, ink, setName, setInk } = useBrand();

  return (
    <div className={cn('flex flex-col gap-5', !large && 'sm:flex-row sm:items-end sm:gap-8', className)}>
      <div className="flex-1">
        <label htmlFor={id} className="block text-[15px] font-semibold text-on-surface">
          Your business name
        </label>
        <input
          id={id}
          value={name}
          maxLength={MAX_BRAND_LENGTH}
          onChange={(e) => setName(e.target.value)}
          placeholder={DEFAULT_BRAND}
          autoComplete="organization"
          enterKeyHint="done"
          className={cn(
            'mt-1 w-full rounded-none border-0 border-b-2 border-on-surface bg-transparent py-2 font-headline-md font-bold text-on-surface placeholder:text-on-surface/30 focus:border-destructive focus:outline-none',
            large ? 'text-[clamp(28px,3.4vw,46px)] tracking-tight' : 'text-[24px]'
          )}
        />
      </div>
      <fieldset>
        <legend className="mb-2 text-[15px] font-semibold text-on-surface">Ink colour</legend>
        <div className="flex gap-1">
          {INKS.map((i) => (
            <label key={i.value} className="grid h-11 w-11 cursor-pointer place-items-center" title={i.name}>
              <input type="radio" name={`${id}-ink`} className="peer sr-only" checked={ink === i.value} onChange={() => setInk(i.value)} aria-label={i.name} />
              <span
                className="h-8 w-8 rounded-full ring-offset-[3px] ring-offset-background peer-checked:ring-2 peer-checked:ring-on-surface peer-focus-visible:ring-2 peer-focus-visible:ring-destructive"
                style={{ background: i.value }}
              />
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
