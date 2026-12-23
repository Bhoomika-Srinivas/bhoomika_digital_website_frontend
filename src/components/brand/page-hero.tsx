import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CmykBar, Eyebrow, InkBlobs, WordReveal } from '@/components/motion/motion';

// The dark header that opens every inner page: eyebrow, a headline whose
// words rise in, a line of intro text, optional buttons and a picture.

interface PageHeroProps {
  eyebrow: string;
  /** Headline lines. Wrap a word in [brackets] to colour it. */
  title: string[];
  intro?: ReactNode;
  actions?: ReactNode;
  crumbs?: { label: string; to?: string }[];
  aside?: ReactNode;
  accent?: string;
  bg?: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function PageHero({ eyebrow, title, intro, actions, crumbs, aside, accent = '#D4007E', bg = '#0D0C14' }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden text-white grain" style={{ background: bg }}>
      <InkBlobs dim />
      <div className={`relative max-w-[1280px] mx-auto px-5 md:px-16 pt-[100px] md:pt-[120px] pb-10 md:pb-14 grid gap-10 items-center ${aside ? 'md:grid-cols-[1.15fr_0.85fr]' : ''}`}>
        <div>
          {crumbs && (
            <motion.nav
              className="flex flex-wrap items-center gap-1.5 text-[12px] text-white/50 mb-7"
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
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <Eyebrow dark>{eyebrow}</Eyebrow>
          </motion.div>
          <h1
            className="font-display mt-5"
            style={{ fontWeight: 700, fontSize: aside ? 'clamp(32px, 3.8vw, 56px)' : 'clamp(34px, 4.6vw, 64px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}
          >
            <WordReveal lines={title} accent={accent} delay={0.1} />
          </h1>
          {intro && (
            <motion.p
              className="mt-5 text-[16px] md:text-[17px] leading-relaxed text-white/65 max-w-xl"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
            >
              {intro}
            </motion.p>
          )}
          {actions && (
            <motion.div
              className="mt-7 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            >
              {actions}
            </motion.div>
          )}
        </div>
        {aside && (
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
          >
            {aside}
          </motion.div>
        )}
      </div>
      <CmykBar height={5} />
    </section>
  );
}
