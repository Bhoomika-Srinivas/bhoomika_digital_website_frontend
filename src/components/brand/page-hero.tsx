import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Eyebrow, WordReveal } from '@/components/motion/motion';

// The header that opens every inner page: a photo of the shop's work,
// darkened, with the breadcrumb, a big title and one short line. It takes
// about a quarter of the screen so the real content shows straight away.

interface PageHeroProps {
  eyebrow: string;
  /** Title words. Lines are joined into one; wrap a word in [brackets] to colour it. */
  title: string[];
  intro?: ReactNode;
  crumbs?: { label: string; to?: string }[];
  accent?: string;
  /** Photo of the work behind the header */
  image?: string;
  imagePosition?: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function PageHero({ eyebrow, title, intro, crumbs, accent = '#B23A6E', image = '/hero-banner-full.webp', imagePosition = '50% 40%' }: PageHeroProps) {
  return (
    <section data-nav="dark" className="relative overflow-hidden text-white flex items-end min-h-[170px] md:min-h-[230px]" style={{ background: '#0D0C14' }}>
      <motion.img
        src={image} alt="" aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: imagePosition }}
        initial={{ scale: 1.06, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2, ease: EASE }}
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(13,12,20,0.94) 0%, rgba(13,12,20,0.78) 45%, rgba(13,12,20,0.5) 100%), linear-gradient(0deg, rgba(13,12,20,0.6) 0%, rgba(13,12,20,0) 50%)' }} />
      <div className="relative w-full max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-[76px] md:pt-[96px] pb-5 md:pb-7">
        {crumbs && (
          <motion.nav
            className="hidden md:flex flex-wrap items-center gap-1.5 text-[12px] text-white/50 mb-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            aria-label="Breadcrumb"
          >
            {crumbs.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                {c.to ? <Link to={c.to} className="hover:text-white transition-colors">{c.label}</Link> : <span className="text-white/80">{c.label}</span>}
                {i < crumbs.length - 1 && <ChevronRight size={12} />}
              </span>
            ))}
          </motion.nav>
        )}
        <div>
          <div className="min-w-0">
            <Eyebrow dark>{eyebrow}</Eyebrow>
            <h1 className="font-display mt-2" style={{ fontWeight: 700, fontSize: 'clamp(26px, 3.2vw, 48px)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
              <WordReveal lines={[title.join(' ')]} accent={accent} delay={0.05} />
            </h1>
          </div>
          {intro && (
            <motion.p
              className="mt-2 md:mt-3 text-[13.5px] md:text-[17px] leading-snug text-white/75 max-w-xl line-clamp-2"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
            >
              {intro}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
