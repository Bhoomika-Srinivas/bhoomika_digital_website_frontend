import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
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

// ── Component ──────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'Portfolio', to: '/solutions' },
  { label: 'About',     to: '/about' },
  { label: 'Contact',   to: '/contact' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="flex items-center gap-3 shrink-0" onClick={onClick}>
      <span className="grid place-items-center w-10 h-10 rounded-xl bg-white overflow-hidden">
        <img src="/logo.jpg" alt="" className="w-8 h-8 object-contain" />
      </span>
      <span className="font-display text-white leading-none" style={{ fontWeight: 600, fontSize: 15, letterSpacing: '0.02em' }}>
        BHOOMIKA<span style={{ color: '#D4007E' }}>.</span>
        <span className="block text-[10px] tracking-[0.32em] font-semibold mt-1" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-body)' }}>DIGITAL</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [megaOpen, setMegaOpen]     = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever the page changes
  useEffect(() => { setDrawerOpen(false); setMegaOpen(false); }, [location.pathname]);

  // Stop the page scrolling behind the full-screen phone menu
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  return (
    <>
      <header
        className="fixed top-0 w-full z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500"
        style={{
          background: scrolled || megaOpen ? 'rgba(13,12,20,0.82)' : 'rgba(13,12,20,0.55)',
          backdropFilter: 'blur(18px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
          boxShadow: scrolled ? '0 10px 30px -12px rgba(0,0,0,0.5)' : 'none',
        }}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="flex items-center justify-between px-5 md:px-12 h-[72px] max-w-[1400px] mx-auto">
          <Logo />

          <nav className="hidden md:flex items-center gap-9 text-[13px] font-semibold tracking-[0.04em] text-white/80">
            <button
              className={`link-sweep flex items-center gap-1.5 bg-transparent border-0 p-0 cursor-pointer hover:text-white transition-colors ${megaOpen || location.pathname.startsWith('/products') || location.pathname.startsWith('/category') ? 'active text-white' : ''}`}
              onMouseEnter={() => setMegaOpen(true)}
              onFocus={() => setMegaOpen(true)}
              onClick={() => { navigate('/products'); setMegaOpen(false); }}
            >
              Products
              <ChevronDown size={13} className={`transition-transform duration-300 ${megaOpen ? 'rotate-180' : ''}`} />
            </button>
            {NAV_LINKS.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                onMouseEnter={() => setMegaOpen(false)}
                className={({ isActive }) => `link-sweep hover:text-white transition-colors ${isActive ? 'active text-white' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/contact" className="btn btn-primary hidden md:inline-flex" style={{ height: 42, padding: '0 20px', fontSize: 13 }}>
              Get a quote <ArrowRight size={15} />
            </Link>
            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden grid place-items-center w-11 h-11 rounded-full text-white"
              style={{ background: 'rgba(255,255,255,0.08)' }}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* ── Products mega menu ── */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              className="absolute top-full left-0 w-full overflow-hidden"
              style={{ background: 'rgba(13,12,20,0.96)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
              initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
              animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
              exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.45, ease: EASE }}
              onMouseEnter={() => setMegaOpen(true)}
            >
              <motion.div
                className="max-w-[1400px] mx-auto px-12 py-10 grid grid-cols-4 gap-x-10 gap-y-9"
                initial="hidden" animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.08 } } }}
              >
                {PRODUCTS_MEGA.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <motion.div key={cat.title} variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}>
                      <Link to={cat.to} onClick={() => setMegaOpen(false)} className="group flex items-center gap-2.5 mb-4">
                        <span className="grid place-items-center w-8 h-8 rounded-lg transition-colors duration-300 group-hover:bg-[#D4007E]" style={{ background: 'rgba(255,255,255,0.08)' }}>
                          <Icon size={15} className="text-white" />
                        </span>
                        <span className="text-[14px] font-semibold text-white">{cat.title}</span>
                      </Link>
                      <ul className="space-y-2 pl-[42px]">
                        {cat.items.map((item) => (
                          <li key={item}>
                            <Link to={cat.to} onClick={() => setMegaOpen(false)}
                              className="text-[13px] text-white/55 hover:text-white inline-block transition-[color,transform] duration-300 hover:translate-x-1">
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
                  className="relative overflow-hidden rounded-2xl p-6 flex flex-col justify-between"
                  style={{ background: 'linear-gradient(135deg, #2D24B5, #D4007E)' }}
                >
                  <p className="font-display text-white text-[22px] leading-[1.05]" style={{ fontWeight: 600 }}>Something custom in mind?</p>
                  <Link to="/contact" onClick={() => setMegaOpen(false)} className="inline-flex items-center gap-2 text-white font-semibold text-sm mt-6">
                    Talk to us <ArrowRight size={15} />
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Phone menu: full screen, links slide in one by one ── */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto"
            style={{ background: '#0D0C14' }}
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="ink-blob m" style={{ width: 260, height: 260, top: -80, right: -60, opacity: 0.35 }} />
            <span className="ink-blob c" style={{ width: 220, height: 220, bottom: 40, left: -80, opacity: 0.3 }} />
            <div className="relative flex items-center justify-between px-5 h-[72px]">
              <Logo onClick={() => setDrawerOpen(false)} />
              <button onClick={() => setDrawerOpen(false)} className="grid place-items-center w-11 h-11 rounded-full text-white" style={{ background: 'rgba(255,255,255,0.08)' }} aria-label="Close menu">
                <X size={20} />
              </button>
            </div>

            <motion.nav
              className="relative flex-1 px-6 pt-6 pb-10"
              initial="hidden" animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
            >
              {[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, ...NAV_LINKS].map(({ label, to }) => (
                <motion.div key={to} variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } } }}>
                  <Link to={to} onClick={() => setDrawerOpen(false)}
                    className="font-display block py-2 text-white text-[40px] leading-[1.05]" style={{ fontWeight: 600, letterSpacing: '-0.03em' }}>
                    {label}
                  </Link>
                </motion.div>
              ))}

              <motion.p variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="pt-8 pb-3 text-[11px] font-medium tracking-[0.18em] uppercase text-white/40">
                Browse by category
              </motion.p>
              <div className="grid grid-cols-2 gap-2">
                {PRODUCTS_MEGA.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <motion.div key={cat.title} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}>
                      <Link to={cat.to} onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-2.5 h-full p-3 rounded-xl text-[13px] font-semibold text-white/85 active:scale-[0.97] transition-transform"
                        style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <Icon size={16} className="shrink-0" style={{ color: '#4CC3F0' }} />
                        {cat.title}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }} className="pt-8">
                <Link to="/contact" onClick={() => setDrawerOpen(false)} className="btn btn-primary w-full">
                  Get a quote <ArrowRight size={16} />
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
