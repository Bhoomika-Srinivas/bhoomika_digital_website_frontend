import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from '@/components/brand/brand-mark';
import { ProductMockup } from '@/components/mockups/product-mockup';
import { CATEGORIES } from '@/shared/data/categories';
import { CATEGORY_THEME } from '@/shared/data/category-theme';
import { cn } from '@/lib/utils';

const LINKS = [
  { label: 'Solutions', to: '/solutions' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn('flex h-full items-center text-[16px] font-semibold underline-offset-[7px] hover:underline', isActive && 'underline decoration-2 decoration-destructive');

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="flex min-h-11 items-center gap-2.5" aria-label="Bhoomika Digital, home">
      <BrandMark className="h-10 text-[#2d2a8c]" />
      <span className="font-headline-md text-[21px] font-bold tracking-tight">Bhoomika Digital</span>
    </Link>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [mega, setMega] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mega]);

  const close = () => {
    setMega(false);
    drawer.current?.close();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-on-surface/15 bg-background text-on-surface" onMouseLeave={() => setMega(false)}>
      <div className="wrap flex h-[67px] items-center justify-between">
        <Logo onClick={close} />

        <nav aria-label="Main" className="hidden h-full items-center gap-9 md:flex">
          <div className="flex h-full items-center" onMouseEnter={() => setMega(true)}>
            <NavLink to="/products" onClick={close} className={linkClass({ isActive: pathname === '/products' || pathname.startsWith('/category') })}>Products</NavLink>
            {/* Hover already opened it for mouse users, so only the keyboard toggles. */}
            <button type="button" aria-label="Product categories" aria-expanded={mega} onClick={(e) => setMega((o) => e.detail > 0 || !o)} className="grid h-11 w-8 cursor-pointer place-items-center">
              <ChevronDown size={16} className={cn('transition-transform', mega && 'rotate-180')} />
            </button>
          </div>
          {LINKS.map((l) => <NavLink key={l.to} to={l.to} className={linkClass} onMouseEnter={() => setMega(false)}>{l.label}</NavLink>)}
          <Link to="/contact" className="btn btn-red min-h-11 py-2">Get a quote</Link>
        </nav>

        <button type="button" onClick={() => drawer.current?.showModal()} aria-label="Open menu" className="-mr-2 grid h-11 w-11 cursor-pointer place-items-center md:hidden">
          <Menu size={24} />
        </button>
      </div>

      {mega && (
        <div className="absolute inset-x-0 top-full hidden border-b border-on-surface/15 bg-background shadow-[0_24px_40px_-20px_rgba(42,23,16,0.35)] md:block">
          <ul className="wrap grid grid-cols-3 gap-x-8 gap-y-2 py-7">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/category/${c.slug}`} onClick={close} className="flex items-center gap-4 rounded-lg p-2 hover:bg-surface-container">
                  <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-md" style={{ background: CATEGORY_THEME[c.slug].ground }}>
                    <ProductMockup slug={CATEGORY_THEME[c.slug].lead[0]} className="h-full w-full" />
                  </span>
                  <span>
                    <span className="block text-[16px] font-semibold">{c.name}</span>
                    <span className="block text-[14px] leading-snug text-on-surface-variant">{c.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <dialog ref={drawer} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-background text-on-surface">
        <div className="wrap flex h-[67px] items-center justify-between border-b border-on-surface/15">
          <Logo onClick={close} />
          <button type="button" onClick={close} aria-label="Close menu" className="-mr-2 grid h-11 w-11 place-items-center"><X size={24} /></button>
        </div>
        <nav aria-label="Mobile" className="wrap pb-12 pt-5">
          {[{ label: 'Products', to: '/products' }, ...LINKS].map((l) => (
            <Link key={l.to} to={l.to} onClick={close} className="block py-1.5 font-headline-md text-[38px] font-bold leading-tight tracking-tight">{l.label}</Link>
          ))}
          <ul className="mt-6 border-t border-on-surface/15 pt-4">
            {CATEGORIES.map((c) => (
              <li key={c.slug}><Link to={`/category/${c.slug}`} onClick={close} className="flex min-h-11 items-center text-[17px]">{c.name}</Link></li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
