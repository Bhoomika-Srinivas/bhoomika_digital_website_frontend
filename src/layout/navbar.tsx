import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu, X, ChevronDown, ArrowRight,
  Building2, Megaphone, MapPin, CalendarDays, Briefcase, Shirt, Layers,
  type LucideIcon,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// ── Products data ──────────────────────────────────────────────────────────────

interface ProductCat {
  icon: LucideIcon;
  title: string;
  to: string;
  items: string[];
}

const PRODUCTS_MEGA: ProductCat[] = [
  {
    icon: Building2,
    title: 'Business Essentials',
    to: '/category/business-stationery',
    items: ['Letterheads & Envelopes', 'Bill & Invoice Books', 'Cash Receipts & Vouchers', 'ID Cards'],
  },
  {
    icon: Megaphone,
    title: 'Marketing & Promotion',
    to: '/category/marketing-promotional',
    items: ['Flyers & Pamphlets', 'Brochures & Catalogues', 'Danglers & Wobblers', 'Certificates & Bibs'],
  },
  {
    icon: MapPin,
    title: 'Shop & Exterior Signage',
    to: '/category/signage-glow',
    items: ['3D LED Acrylic Boards', 'Backlit Glow Sign Boards', 'Lollipop Signboards', 'Flex & Sunboard Signs'],
  },
  {
    icon: CalendarDays,
    title: 'Exhibitions & Events',
    to: '/category/exhibition-event',
    items: ['Standees & Shape Cut Standees', 'Collapsible Backdrops', 'Canopies & Tents', 'Promotional Flags'],
  },
  {
    icon: Briefcase,
    title: 'Corporate Space',
    to: '/category/corporate-branding',
    items: ['Frosted & One-Way Vision Films', 'Vinyl Wallpapers & Floor Graphics', 'Acrylic Name Boards', 'Aluminium Clip-on Frames'],
  },
  {
    icon: Shirt,
    title: 'Apparel & Merchandise',
    to: '/category/apparel-accessories',
    items: ['T-Shirts (Polo, Round, V-Neck)', 'Promotional Caps', 'Custom Umbrellas'],
  },
  {
    icon: Layers,
    title: 'Large Format & Wall Decor',
    to: '/category/photo-wall-decor',
    items: ['Canvas, Vinyl & Flex Printing', 'Self-Adhesive & Fabric Prints', 'Acrylic & Photo Frames', 'Acrylic Wall Clocks'],
  },
];

// ── Shared link style ─────────────────────────────────────────────────────────
const NAV_BASE: React.CSSProperties = {
  fontFamily:    'Inter, sans-serif',
  fontWeight:    700,
  fontSize:      '12.5px',
  letterSpacing: '0.10em',
  textTransform: 'uppercase',
  color:         '#5a3020',
  transition:    'color 0.15s',
};
const NAV_ACTIVE: React.CSSProperties = { ...NAV_BASE, color: '#ec2c24' };

// ── Component ──────────────────────────────────────────────────────────────────

export default function Navbar() {
  const [drawerOpen, setDrawerOpen]   = useState(false);
  const [activeMenu, setActiveMenu]   = useState<string | null>(null);
  const navigate = useNavigate();

  return (
    <>
      {/* ── Header ──────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 w-full z-50"
        style={{
          background:      'rgba(248,246,242,0.96)',
          backdropFilter:  'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          borderBottom:    '1px solid rgba(104,44,29,0.10)',
        }}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="flex items-center justify-between px-5 md:px-16 h-[68px] max-w-[1400px] mx-auto">

          {/* ── Logo ── */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0"
            onClick={() => setActiveMenu(null)}
          >
            {/* Logo image — no colour invert on light bg */}
            <img src="/logo.jpg" alt="Bhoomika Digital" className="h-10 w-auto" />
            <span style={{
              fontFamily:    'Inter, sans-serif',
              fontWeight:    800,
              fontSize:      '15px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color:         '#2a1710',
              whiteSpace:    'nowrap',
              lineHeight:    1,
            }}>
              Bhoomika Digital
            </span>
          </Link>

          {/* ── Desktop nav — flat uppercase links ── */}
          <nav className="hidden md:flex items-center gap-8" onMouseLeave={() => setActiveMenu(null)}>

            {/* Products — has mega menu */}
            <button
              style={activeMenu === 'products' ? NAV_ACTIVE : NAV_BASE}
              className="flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0"
              onMouseEnter={() => setActiveMenu('products')}
              onClick={() => { navigate('/products'); setActiveMenu(null); }}
              onFocus={() => setActiveMenu('products')}
            >
              Products
              <ChevronDown
                size={11}
                style={{ marginTop: 1, transition: 'transform 0.2s' }}
                className={activeMenu === 'products' ? 'rotate-180' : ''}
              />
            </button>

            <NavLink
              to="/solutions"
              style={({ isActive }) => isActive ? NAV_ACTIVE : NAV_BASE}
              onMouseEnter={() => setActiveMenu(null)}
            >
              Portfolio
            </NavLink>

            <NavLink
              to="/about"
              style={({ isActive }) => isActive ? NAV_ACTIVE : NAV_BASE}
              onMouseEnter={() => setActiveMenu(null)}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              style={({ isActive }) => isActive ? NAV_ACTIVE : NAV_BASE}
              onMouseEnter={() => setActiveMenu(null)}
            >
              Contact Us
            </NavLink>
          </nav>

          {/* ── Right actions ── */}
          <div className="flex items-center gap-4">
            {/* Desktop CTA */}
            <Link
              to="/contact"
              onClick={() => setActiveMenu(null)}
              className="hidden md:inline-flex h-10 items-center gap-2 px-6 text-white hover:opacity-90 transition-opacity"
              style={{
                background:    '#ec2c24',
                fontFamily:    'Inter, sans-serif',
                fontWeight:    700,
                fontSize:      '12px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                borderRadius:  '4px',
              }}
            >
              Get a Quote
              <ArrowRight size={12} />
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden"
              style={{ color: '#2a1710' }}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* ── Products Mega-Menu ─────────────────────────────────────── */}
        <AnimatePresence>
          {activeMenu === 'products' && (
            <motion.div
              className="absolute top-full left-0 w-full border-b shadow-[0_16px_48px_rgba(0,0,0,0.10)]"
              style={{
                background:   'rgba(248,246,242,0.99)',
                borderColor:  'rgba(104,44,29,0.10)',
              }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: [0.4, 0, 0.2, 1] }}
              onMouseEnter={() => setActiveMenu('products')}
            >
              <div className="max-w-[1400px] mx-auto px-5 md:px-16 py-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10">
                  {[...PRODUCTS_MEGA, null].map((cat, idx) => {
                    const showDivider = (idx + 1) % 4 !== 0 && idx < PRODUCTS_MEGA.length;
                    const isFirstInRow = idx % 4 === 0;

                    if (!cat) {
                      return (
                        <div key="cta" className="ml-8 flex flex-col justify-center bg-surface-container-low rounded-xl px-6 py-5">
                          <p className="text-xs text-on-surface-variant leading-relaxed mb-3">
                            Can't find what you're looking for?
                          </p>
                          <Link
                            to="/contact"
                            onClick={() => setActiveMenu(null)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary transition-colors"
                          >
                            Talk to us <ArrowRight size={13} />
                          </Link>
                        </div>
                      );
                    }

                    const Icon = cat.icon;
                    return (
                      <div
                        key={cat.title}
                        className={`${showDivider ? 'border-r border-soft-separator/60' : ''} ${isFirstInRow ? 'pl-0' : 'pl-8'} pr-8`}
                      >
                        <Link
                          to={cat.to}
                          onClick={() => setActiveMenu(null)}
                          className="group flex items-center gap-2 mb-4"
                        >
                          <Icon size={14} className="text-primary shrink-0" strokeWidth={2} />
                          <span className="text-sm font-semibold text-primary group-hover:text-secondary transition-colors leading-none">
                            {cat.title}
                          </span>
                        </Link>
                        <ul className="space-y-2.5">
                          {cat.items.map((item) => (
                            <li key={item}>
                              <Link
                                to={cat.to}
                                onClick={() => setActiveMenu(null)}
                                className="text-xs text-on-surface-variant hover:text-primary hover:translate-x-1 transition-all duration-150 inline-block leading-snug"
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Mobile backdrop ──────────────────────────────────────────── */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/30"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDrawerOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ── Mobile drawer ────────────────────────────────────────────── */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-[60] w-[280px] flex flex-col shadow-2xl transition-transform duration-300 ease-out ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ background: '#F8F6F2', borderRight: '1px solid rgba(104,44,29,0.10)' }}
      >
        <div className="flex items-center justify-between px-5 h-[68px] border-b" style={{ borderColor: 'rgba(104,44,29,0.10)' }}>
          <Link to="/" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2">
            <img src="/logo.jpg" alt="Bhoomika Digital" className="h-9 w-auto" />
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#2a1710' }}>
              Bhoomika Digital
            </span>
          </Link>
          <button onClick={() => setDrawerOpen(false)} className="p-1" style={{ color: '#5a3020' }} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
          {[
            { label: 'Products',  to: '/products' },
            { label: 'Portfolio', to: '/solutions' },
            { label: 'About',     to: '/about' },
            { label: 'Contact Us', to: '/contact' },
          ].map(({ label, to }) => (
            <Link
              key={label} to={to}
              onClick={() => setDrawerOpen(false)}
              className="flex items-center h-11 px-3 rounded-lg transition-colors"
              style={{ fontWeight: 700, fontSize: '12px', letterSpacing: '0.10em', textTransform: 'uppercase', color: '#5a3020' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(104,44,29,0.07)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              {label}
            </Link>
          ))}

          <p className="px-3 pt-6 pb-2 text-[10px] font-bold tracking-[0.14em] uppercase" style={{ color: '#9a8478' }}>
            Browse by category
          </p>
          {PRODUCTS_MEGA.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.title}
                to={cat.to}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-3 h-10 px-3 rounded-lg text-[13px] font-medium hover:bg-[rgba(104,44,29,0.07)] transition-colors"
                style={{ color: '#2a1710' }}
              >
                <Icon size={15} className="text-primary shrink-0" />
                {cat.title}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 pb-8 pt-3 border-t" style={{ borderColor: 'rgba(104,44,29,0.10)' }}>
          <Link
            to="/contact" onClick={() => setDrawerOpen(false)}
            className="flex items-center justify-center h-11 text-white hover:opacity-90 transition-opacity"
            style={{ background: '#ec2c24', fontWeight: 700, fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', borderRadius: 4 }}
          >
            Get a Quote
          </Link>
        </div>
      </aside>
    </>
  );
}
