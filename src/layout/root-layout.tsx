import { useEffect } from 'react';
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { LayoutGrid, Search } from 'lucide-react';
import { SITE, whatsappLink } from '@/config/site';
import Footer from './footer';
import Navbar from './navbar';

const PAGE_TITLES: Record<string, string> = {
  '/products': 'Products',
  '/solutions': 'Solutions',
  '/about': 'About',
  '/contact': 'Contact',
};

const CHAT = whatsappLink('Hi, I would like to enquire about your printing services.');

function WhatsAppIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="wrap flex min-h-[70vh] flex-col items-start justify-center gap-5 py-20">
      <h1 className="display-xl">{title}</h1>
      <p className="max-w-[44ch] text-[18px] leading-relaxed text-on-surface-variant">
        Online ordering is not open yet. Send us your order on WhatsApp and we will take it from there.
      </p>
      <a href={CHAT} target="_blank" rel="noopener noreferrer" className="btn btn-red">Order on WhatsApp</a>
    </div>
  );
}

export default function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = PAGE_TITLES[pathname];
    document.title = page ? `${page} | ${SITE.name}` : `${SITE.name} | Printing, signage and branding`;
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {/* A first load always has the key 'default', so tell those pages apart by path. */}
      <ScrollRestoration getKey={(l) => (l.key === 'default' ? l.pathname : l.key)} />

      {/* Desktop chat button. On phones the bottom bar carries it. */}
      <a
        href={CHAT} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#2a1710] text-white shadow-[0_6px_20px_rgba(42,23,16,0.35)] ring-2 ring-white/70 transition-colors hover:bg-[#682c1d] md:grid"
      >
        <WhatsAppIcon size={26} />
      </a>

      <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-on-surface/15 bg-background pb-[env(safe-area-inset-bottom)] text-[13px] font-semibold text-on-surface md:hidden">
        <Link to="/products" className="flex h-16 flex-col items-center justify-center gap-1"><LayoutGrid size={21} aria-hidden />Products</Link>
        <Link to="/products?search" className="flex h-16 flex-col items-center justify-center gap-1"><Search size={21} aria-hidden />Search</Link>
        <a href={CHAT} target="_blank" rel="noopener noreferrer" className="flex h-16 flex-col items-center justify-center gap-1 bg-[#d6231c] text-white"><WhatsAppIcon size={21} />WhatsApp</a>
      </nav>
    </div>
  );
}
