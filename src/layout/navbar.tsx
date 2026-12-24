import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu, X, ChevronDown, ArrowRight, MessageCircle,
  Building2, Megaphone, MapPin, CalendarDays, Briefcase, Shirt, Layers,
  type LucideIcon,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { whatsappLink } from '@/config/business';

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

function Logo({ onClick, dark = false }: { onClick?: () => void; dark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3 shrink-0" onClick={onClick}>
      <span className="grid place-items-center w-9 h-9 md:w-10 md:h-10 bg-white overflow-hidden" style={dark ? undefined : { boxShadow: 'inset 0 0 0 1px #E4E1DA' }}>
        <img src="/logo.jpg" alt="" className="w-8 h-8 object-contain" />
      </span>
      <span className={`font-display leading-none ${dark ? 'text-white' : 'text-[#0D0C14]'}`} style={{ fontWeight: 700, fontSize: 15, letterSpacing: '0.02em' }}>
        BHOOMIKA.
        <span className="block text-[10px] tracking-[0.32em] font-semibold mt-1" style={{ color: dark ? 'rgba(255,255,255,0.55)' : '#6B6880', fontFamily: 'var(--font-body)' }}>DIGITAL</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [megaOpen, setMegaOpen]     = useState(false);
  const [darkUnder, setDarkUnder]   = useState(false);
  const [clearUnder, setClearUnder] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // The glass tint and text colour follow whatever sits under the bar:
  // white over sections marked data-nav="dark", dark ink everywhere else.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const header = document.querySelector('header[data-site-nav]');
      const y = header ? header.getBoundingClientRect().height / 2 : 30;
      const under = document.elementsFromPoint(window.innerWidth / 2, y).find((el) => !header?.contains(el));
      setDarkUnder(Boolean(under?.closest('[data-nav="dark"]')));
      // Over the home landing screen the bar has no glass at all
      setClearUnder(Boolean(under?.closest('[data-nav-clear]')));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    check();
    const late = window.setTimeout(check, 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(late);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

  // Close menus whenever the page changes
  useEffect(() => { setDrawerOpen(false); setMegaOpen(false); }, [location.pathname]);

  // Stop the page scrolling behind the full-screen phone menu
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  const onDark = darkUnder || megaOpen;

  return (
    <>
      <header
        data-site-nav
        // Clear over the home landing screen; after that, frosted glass like the iPhone:
        // light over light parts, smoky over dark parts
        className={`fixed top-0 w-full z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${clearUnder && !megaOpen ? 'bg-transparent' : onDark ? 'glass-dark' : 'glass-light'}`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="flex items-center justify-between px-4 md:px-8 lg:px-10 h-[60px] md:h-[72px] max-w-[1920px] mx-auto">
          <Logo dark={onDark} />

          <nav className={`hidden md:flex items-center gap-9 text-[13px] font-semibold tracking-[0.04em] transition-colors ${onDark ? 'nav-on-dark text-white/85' : 'text-[#4A4758]'}`}>
            <button
              className={`link-sweep flex items-center gap-1.5 bg-transparent border-0 p-0 cursor-pointer hover:text-[#0D0C14] transition-colors ${megaOpen || location.pathname.startsWith('/products') || location.pathname.startsWith('/category') ? 'active text-[#0D0C14]' : ''}`}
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
                className={({ isActive }) => `link-sweep hover:text-[#0D0C14] transition-colors ${isActive ? 'active text-[#0D0C14]' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/contact" className={`btn hidden md:inline-flex ${onDark ? 'bg-white text-[#0D0C14] hover:bg-white/85' : 'btn-primary'}`} style={{ height: 40, padding: '0 18px', fontSize: 13 }}>
              Get a quote <ArrowRight size={15} />
            </Link>
            <button
              onClick={() => setDrawerOpen(true)}
              className={`md:hidden grid place-items-center w-10 h-10 -mr-2 ${onDark ? 'text-white' : 'text-[#0D0C14]'}`}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* ── Products menu: dark frosted glass, each group with what it covers ── */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              className="absolute top-full left-0 w-full glass-panel-dark"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
              onMouseEnter={() => setMegaOpen(true)}
            >
              <motion.div
                className="max-w-[1920px] mx-auto px-8 lg:px-10 py-8 grid grid-cols-4 gap-x-10 gap-y-8"
                initial="hidden" animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.05 } } }}
              >
                {PRODUCTS_MEGA.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <motion.div key={cat.title} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } } }}>
                      <Link to={cat.to} onClick={() => setMegaOpen(false)} className="group flex items-center gap-2.5 mb-3.5">
                        <span className="grid place-items-center w-8 h-8 bg-white/10 transition-colors duration-300 group-hover:bg-white/20">
                          <Icon size={15} className="text-white" />
                        </span>
                        <span className="text-[14px] font-semibold text-white">{cat.title}</span>
                      </Link>
                      <ul className="space-y-2 pl-[42px]">
                        {cat.items.map((item) => (
                          <li key={item}>
                            <Link to={cat.to} onClick={() => setMegaOpen(false)}
                              className="text-[13px] text-white/60 hover:text-white inline-block transition-[color,transform] duration-300 hover:translate-x-1">
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } } }}
                  className="relative overflow-hidden p-6 flex flex-col justify-between border border-white/15 bg-white/[0.06]"
                >
                  <p className="font-display text-white text-[20px] leading-[1.05]" style={{ fontWeight: 700 }}>Something custom in mind?</p>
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
            style={{ background: '#F5F3EE' }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="relative flex items-center justify-between px-4 h-[60px]" style={{ borderBottom: '1px solid #E2DED6' }}>
              <Logo onClick={() => setDrawerOpen(false)} />
              <button onClick={() => setDrawerOpen(false)} className="grid place-items-center w-10 h-10 text-[#0D0C14]" style={{ background: 'rgba(13,12,20,0.06)' }} aria-label="Close menu">
                <X size={20} />
              </button>
            </div>

            <motion.nav
              className="relative flex-1 px-5 pt-4 pb-10"
              initial="hidden" animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
            >
              {[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, ...NAV_LINKS].map(({ label, to }) => (
                <motion.div key={to} variants={{ hidden: { opacity: 0, x: 16 }, show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } } }}>
                  <Link to={to} onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between py-3.5 text-[#0D0C14] text-[17px] font-semibold leading-none" style={{ borderBottom: '1px solid #E2DED6' }}>
                    {label}<ArrowRight size={16} className="text-[#8A879A]" />
                  </Link>
                </motion.div>
              ))}

              <motion.p variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="pt-7 pb-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#6B6880]">
                Browse by category
              </motion.p>
              <div className="bg-white" style={{ border: '1px solid #E2DED6' }}>
                {PRODUCTS_MEGA.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <motion.div key={cat.title} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}>
                      <Link to={cat.to} onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-3 text-[14px] text-[#0D0C14] active:bg-[#F5F3EE]"
                        style={{ borderBottom: '1px solid #EFECE6' }}>
                        <Icon size={16} className="shrink-0 text-[#0D0C14]" />
                        {cat.title}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }} className="pt-6 grid grid-cols-2 gap-2.5">
                <Link to="/contact" onClick={() => setDrawerOpen(false)} className="btn btn-primary">
                  Get a quote
                </Link>
                <a href={whatsappLink("Hi, I'd like to enquire about your printing services.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <MessageCircle size={16} style={{ color: '#1FA855' }} /> WhatsApp
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
