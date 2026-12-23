import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '@/shared/data/categories';

const CATEGORY_IMAGES: Record<string, string> = {
  'business-stationery':    '/business-stationery-cover.webp',
  'certificates-awards':    '/certificates-awards-cover.webp',
  'marketing-promotional':  '/marketing-promotional-cover.webp',
  'corporate-branding':     '/corporate-branding-cover.webp',
  'exhibition-event':       'https://loremflickr.com/600/400/standee,backdrop,exhibition,event?lock=705',
  'signage-glow':           'https://loremflickr.com/600/400/neon,glow,sign,led,board?lock=706',
  'glass-film':             'https://loremflickr.com/600/400/frosted,glass,film,office?lock=707',
  'apparel-accessories':    'https://loremflickr.com/600/400/polo,tshirt,uniform,branded?lock=708',
  'photo-wall-decor':       'https://loremflickr.com/600/400/canvas,frame,wall,photo,print?lock=709',
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen" style={{ background: '#F8F6F2' }}>

      {/* ── Header ── */}
      <div className="px-5 md:px-16 pt-14 pb-10 md:pt-20 md:pb-12 max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className="text-xs font-semibold tracking-[0.1em] uppercase mb-4 block" style={{ color: '#682c1d' }}>
            All Categories
          </span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-[32px] md:text-[52px] font-bold leading-tight tracking-tight mb-4" style={{ color: '#682c1d' }}>
            Everything we print.
          </h1>
          <p className="text-lg max-w-xl" style={{ color: '#6b5c54' }}>
            Browse all product categories — from business stationery to large-format signage.
          </p>
        </motion.div>
      </div>

      {/* ── Category grid ── */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-16 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
              className="h-full"
            >
              <Link
                to={`/category/${cat.slug}`}
                className="group flex flex-col h-full rounded-2xl overflow-hidden border border-transparent hover:border-[#dca87c] hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)] transition-all duration-300 bg-white"
              >
                {/* Image */}
                <div className="aspect-[3/2] overflow-hidden" style={{ background: '#f0ebe3' }}>
                  <img
                    src={CATEGORY_IMAGES[cat.slug] ?? `https://loremflickr.com/600/400/print,brand,business?lock=${i + 800}`}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h2 className="font-semibold text-[17px] leading-snug transition-colors duration-200" style={{ color: '#682c1d' }}>
                      {cat.name}
                    </h2>
                    <span className="shrink-0 text-[11px] font-semibold text-on-surface-variant/75 bg-surface-container-low rounded-full px-2.5 py-1 mt-0.5">
                      {cat.subcategories.length} types
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-5 flex-1 line-clamp-2">
                    {cat.description}
                  </p>
                  <div className="flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all duration-200" style={{ color: '#682c1d' }}>
                    Browse category <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Bottom CTA ── */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-16 pb-20">
        <div className="rounded-2xl px-6 py-10 md:px-10 md:py-12 flex flex-col md:flex-row items-center text-center md:text-left justify-between gap-6" style={{ background: '#682c1d' }}>
          <div>
            <h3 className="text-white font-bold text-2xl mb-2">Can't find what you need?</h3>
            <p className="text-white/60 text-sm">Tell us what you're looking for — we'll make it happen.</p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity text-white"
            style={{ background: '#ec2c24' }}
          >
            Get a Custom Quote <ArrowRight size={14} />
          </Link>
        </div>
      </div>

    </div>
  );
}
