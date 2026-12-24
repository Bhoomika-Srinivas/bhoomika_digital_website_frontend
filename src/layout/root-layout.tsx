import { useEffect } from 'react';
import { Outlet, useLocation, Link, NavLink } from 'react-router-dom';
import { MotionConfig, motion } from 'motion/react';
import { LayoutGrid, FileText, MessageCircle, ArrowRight } from 'lucide-react';
import { whatsappLink } from '@/config/business';
import { WordReveal } from '@/components/motion/motion';
import Navbar from './navbar';
import Footer from './footer';

const EASE = [0.16, 1, 0.3, 1] as const;

function Notice({ code, title, text }: { code: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden text-white min-h-[80vh] flex items-center" style={{ background: '#0D0C14' }}>
      <div className="relative w-full max-w-[1280px] mx-auto px-5 md:px-16 pt-32 pb-24">
        <p className="font-display leading-none" style={{
          fontWeight: 700, fontSize: 'clamp(96px, 16vw, 200px)', letterSpacing: '-0.06em',
          color: 'rgba(255,255,255,0.12)',
        }}>{code}</p>
        <h1 className="font-display mt-2" style={{ fontWeight: 700, fontSize: 'clamp(26px, 3.4vw, 44px)', letterSpacing: '-0.03em', lineHeight: 1 }}>
          <WordReveal lines={[title]} />
        </h1>
        <p className="mt-5 text-white/60 max-w-md">{text}</p>
        <Link to="/" className="btn btn-primary mt-9">Back to home <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}

function NotFound() {
  return <Notice code="404" title="This page went off the press." text="The page you're looking for doesn't exist or has been moved." />;
}

export function ComingSoon({ title }: { title: string }) {
  return <Notice code="Soon" title={title} text="We're working on this page. Check back soon." />;
}

export { NotFound };

export default function RootLayout() {
  const location = useLocation();
  // /category/<category>/<product> is a product page
  const onProduct = /^\/category\/[^/]+\/[^/]+/.test(location.pathname);

  // Start every new page at the top
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-background overflow-x-clip pb-[calc(52px+env(safe-area-inset-bottom))] md:pb-0">
        <Navbar />

        {/* A process-colour bar sweeps across the top on every page change */}
        <motion.div
          key={'bar-' + location.pathname}
          className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left pointer-events-none"
          style={{ background: 'linear-gradient(90deg, #5FA9C4, #B23A6E, #D8B85C)' }}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ scaleX: { duration: 0.7, ease: EASE }, opacity: { duration: 0.3, delay: 0.6 } }}
        />

        {/* Each page fades and lifts in. A CSS animation, so a page that is
            still loading its code can never be left invisible. */}
        <main key={location.pathname} className="flex-1 page-enter">
          <Outlet />
        </main>
        <Footer />

        {/* ── WhatsApp floating button ── */}
        <motion.a
          href={whatsappLink("Hi, I'd like to enquire about your printing services.")}
          aria-label="Chat with us on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-40 hidden md:flex items-center gap-3 pl-2 pr-5 py-2 text-white"
          style={{ background: '#0D0C14', boxShadow: '0 14px 40px -12px rgba(13,12,20,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.8, ease: EASE }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative grid place-items-center w-10 h-10" style={{ background: '#25D366' }}>
            <span className="absolute inset-0 animate-ping" style={{ background: '#25D366', opacity: 0.35 }} />
            <MessageCircle size={19} className="relative" />
          </span>
          <span className="leading-none">
            <span className="block text-[10px] text-white/50 font-medium mb-1">Need help?</span>
            <span className="block text-sm font-semibold">Chat on WhatsApp</span>
          </span>
        </motion.a>

        {/* ── Phone bottom bar: frosted glass like the top bar. Two quiet links
            and one accent button. On a product page the button jumps to its
            quote form. ── */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
          style={{ background: 'rgba(250,249,246,0.7)', backdropFilter: 'blur(22px) saturate(1.8)', WebkitBackdropFilter: 'blur(22px) saturate(1.8)', borderTop: '1px solid rgba(13,12,20,0.08)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <div className="flex items-center gap-1 h-[56px] px-3">
            <NavLink to="/products" className={({ isActive }) => `flex flex-col items-center justify-center gap-0.5 w-16 h-full ${isActive ? 'text-[#0D0C14]' : 'text-[#5E5B6E]'}`}>
              <LayoutGrid size={18} strokeWidth={1.8} />
              <span className="text-[10.5px] font-medium">Products</span>
            </NavLink>
            <a href={whatsappLink("Hi, I'd like to enquire about your printing services.")} target="_blank" rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-0.5 w-16 h-full text-[#5E5B6E]">
              <MessageCircle size={18} strokeWidth={1.8} />
              <span className="text-[10.5px] font-medium">WhatsApp</span>
            </a>
            {onProduct ? (
              <button onClick={() => document.getElementById('configure')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn btn-primary flex-1 ml-1" style={{ height: 40, fontSize: 13.5 }}>
                <FileText size={15} /> Get a quote
              </button>
            ) : (
              <Link to="/contact" className="btn btn-primary flex-1 ml-1" style={{ height: 40, fontSize: 13.5 }}>
                <FileText size={15} /> Get a quote
              </Link>
            )}
          </div>
        </nav>
      </div>
    </MotionConfig>
  );
}
