import { useEffect } from 'react';
import { Outlet, useLocation, Link, NavLink } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { LayoutGrid, FileText, MessageCircle, ArrowRight } from 'lucide-react';
import { whatsappLink } from '@/config/business';
import { InkBlobs, WordReveal } from '@/components/motion/motion';
import Navbar from './navbar';
import Footer from './footer';

const EASE = [0.16, 1, 0.3, 1] as const;

function Notice({ code, title, text }: { code: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden text-white min-h-[80vh] flex items-center" style={{ background: '#0D0C14' }}>
      <InkBlobs />
      <div className="relative w-full max-w-[1280px] mx-auto px-5 md:px-16 pt-32 pb-24">
        <p className="font-display leading-none" style={{
          fontWeight: 900, fontSize: 'clamp(120px, 24vw, 320px)', letterSpacing: '-0.06em',
          background: 'linear-gradient(90deg, #00AEEF, #EC008C, #FFDE00)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
        }}>{code}</p>
        <h1 className="font-display mt-2" style={{ fontWeight: 900, fontSize: 'clamp(32px, 5vw, 64px)', letterSpacing: '-0.03em', lineHeight: 1 }}>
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

  // Start every new page at the top
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-background overflow-x-clip">
        <Navbar />

        {/* A process-colour bar sweeps across the top on every page change */}
        <motion.div
          key={'bar-' + location.pathname}
          className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left pointer-events-none"
          style={{ background: 'linear-gradient(90deg, #00AEEF, #EC008C, #FFDE00)' }}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ scaleX: { duration: 0.7, ease: EASE }, opacity: { duration: 0.3, delay: 0.6 } }}
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={location.pathname}
            className="flex-1"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
        <Footer />

        {/* ── WhatsApp floating button ── */}
        <motion.a
          href={whatsappLink("Hi, I'd like to enquire about your printing services.")}
          aria-label="Chat with us on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-40 hidden md:flex items-center gap-3 pl-2 pr-5 py-2 rounded-full text-white"
          style={{ background: '#0D0C14', boxShadow: '0 14px 40px -12px rgba(13,12,20,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.8, ease: EASE }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative grid place-items-center w-10 h-10 rounded-full" style={{ background: '#25D366' }}>
            <span className="absolute inset-0 rounded-full animate-ping" style={{ background: '#25D366', opacity: 0.35 }} />
            <MessageCircle size={19} className="relative" />
          </span>
          <span className="leading-none">
            <span className="block text-[10px] text-white/50 font-medium mb-1">Need help?</span>
            <span className="block text-sm font-semibold">Chat on WhatsApp</span>
          </span>
        </motion.a>

        {/* ── Phone bottom bar ── */}
        <nav className="fixed bottom-3 left-3 right-3 z-50 md:hidden flex justify-around items-center h-16 rounded-2xl text-white"
          style={{ background: 'rgba(13,12,20,0.88)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', boxShadow: '0 12px 30px -10px rgba(0,0,0,0.5)' }}>
          <NavLink to="/products" className={({ isActive }) => `flex flex-col items-center gap-1 px-4 active:scale-95 transition-transform ${isActive ? 'text-white' : 'text-white/60'}`}>
            <LayoutGrid size={20} />
            <span className="text-[10px] font-semibold tracking-wider">Products</span>
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `flex flex-col items-center gap-1 px-4 active:scale-95 transition-transform ${isActive ? 'text-white' : 'text-white/60'}`}>
            <FileText size={20} />
            <span className="text-[10px] font-semibold tracking-wider">Get quote</span>
          </NavLink>
          <a href={whatsappLink("Hi, I'd like to enquire about your printing services.")} target="_blank" rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 px-4 active:scale-95 transition-transform text-white/60">
            <MessageCircle size={20} style={{ color: '#25D366' }} />
            <span className="text-[10px] font-semibold tracking-wider">WhatsApp</span>
          </a>
        </nav>
      </div>
    </MotionConfig>
  );
}
