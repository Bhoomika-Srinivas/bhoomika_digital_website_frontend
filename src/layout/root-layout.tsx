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
      <div className="relative w-full max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-32 pb-24">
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

        {/* ── WhatsApp: a small frosted glass button, in the same style as the top bar ── */}
        <motion.a
          href={whatsappLink("Hi, I'd like to enquire about your printing services.")}
          aria-label="Chat with us on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          className="group fixed bottom-6 right-6 z-40 hidden md:flex items-center h-11 pl-3 pr-3 hover:pr-4 gap-0 hover:gap-2 text-[#0D0C14] transition-all duration-300"
          style={{ background: 'rgba(250,249,246,0.72)', backdropFilter: 'blur(22px) saturate(1.8)', WebkitBackdropFilter: 'blur(22px) saturate(1.8)', border: '1px solid rgba(13,12,20,0.1)', boxShadow: '0 10px 30px -16px rgba(13,12,20,0.35)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6, ease: EASE }}
        >
          <MessageCircle size={18} strokeWidth={1.8} />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[13px] font-medium transition-all duration-300 group-hover:max-w-[140px]">Chat on WhatsApp</span>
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
