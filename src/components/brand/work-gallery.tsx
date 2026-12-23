import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Maximize2, Play, X } from 'lucide-react';
import InMotionVideo from '@/components/shared/in-motion-video';

// Big bento gallery of the shop's work. Each tile wipes in as it scrolls into
// view; tapping one opens it full size, with arrows and Esc to move or close.

export interface WorkItem {
  src: string;
  poster?: string;
  video?: boolean;
  title: string;
  tag: string;
  /** Tailwind classes that place the tile in the 12-column grid */
  span: string;
}

export const WORK: WorkItem[] = [
  { src: '/in-motion.mp4', poster: '/in-motion-poster.webp', video: true, title: 'On the press', tag: 'Production', span: 'col-span-2 aspect-[4/3] md:aspect-auto md:col-span-7 md:row-span-2' },
  { src: '/business-stationery-cover.webp', title: 'Stationery suite', tag: 'Business stationery', span: 'aspect-square md:aspect-auto md:col-span-5' },
  { src: '/certificates-awards-cover.webp', title: 'Certificates & awards', tag: 'Recognition', span: 'aspect-square md:aspect-auto md:col-span-5' },
  { src: '/Hero_Animation.mp4', poster: '/hero-poster.webp', video: true, title: 'Building banner', tag: 'Large format', span: 'col-span-2 aspect-[4/5] md:aspect-auto md:col-span-4 md:row-span-2' },
  { src: '/marketing-promotional-cover.webp', title: 'Campaign print', tag: 'Marketing', span: 'aspect-square md:aspect-auto md:col-span-8' },
  { src: '/corporate-branding-cover.webp', title: 'Office branding', tag: 'Corporate space', span: 'aspect-square md:aspect-auto md:col-span-8' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function WorkGallery({ items = WORK, rowHeight = 'md:auto-rows-[300px]' }: { items?: WorkItem[]; rowHeight?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, close, step]);

  const current = open === null ? null : items[open];

  return (
    <>
      <div className={`grid grid-cols-2 md:grid-cols-12 gap-2.5 md:gap-4 ${rowHeight}`}>
        {items.map((it, i) => (
          <motion.button
            key={it.src}
            type="button"
            onClick={() => setOpen(i)}
            className={`group relative overflow-hidden rounded-[18px] md:rounded-[26px] bg-[#17151F] text-left ${it.span}`}
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: EASE }}
            aria-label={`Open ${it.title}`}
          >
            {it.video ? (
              <InMotionVideo src={it.src} poster={it.poster ?? ''} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
            ) : (
              <img src={it.src} alt={it.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover bg-white transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
            )}
            <span className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(0deg, rgba(13,12,20,0.75) 0%, rgba(13,12,20,0) 45%)' }} />
            {/* Colour curtain that lifts off the tile as it comes into view */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 origin-top pointer-events-none"
              style={{ background: ['#26208F', '#A3155F', '#0E6E96'][i % 3] }}
              initial={{ scaleY: 1 }}
              whileInView={{ scaleY: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: 0.15 + (i % 3) * 0.08, ease: EASE }}
            />
            <span className="absolute left-3 right-3 bottom-3 md:left-6 md:right-6 md:bottom-5 flex items-end justify-between gap-3 text-white">
              <span className="min-w-0">
                <span className="block text-[10px] md:text-[11px] font-medium tracking-[0.18em] uppercase text-white/70">{it.tag}</span>
                <span className="block mt-1 text-[15px] md:text-[22px] font-semibold tracking-[-0.02em] leading-tight">{it.title}</span>
              </span>
              <span className="hidden md:grid shrink-0 place-items-center w-11 h-11 rounded-full bg-white/15 backdrop-blur-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                {it.video ? <Play size={16} /> : <Maximize2 size={16} />}
              </span>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center p-4 md:p-10"
            style={{ background: 'rgba(13,12,20,0.94)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
            role="dialog" aria-modal="true" aria-label={current.title}
          >
            <button onClick={close} aria-label="Close" className="absolute top-4 right-4 md:top-6 md:right-6 grid place-items-center w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors">
              <X size={20} />
            </button>
            <motion.div
              key={current.src}
              className="relative w-full max-w-5xl max-h-[78vh] flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              {current.video ? (
                <video src={current.src} poster={current.poster} autoPlay muted loop playsInline controls className="max-w-full max-h-[78vh] rounded-2xl" />
              ) : (
                <img src={current.src} alt={current.title} className="max-w-full max-h-[78vh] rounded-2xl bg-white object-contain" />
              )}
            </motion.div>
            <div className="mt-6 flex items-center gap-4 text-white" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => step(-1)} aria-label="Previous" className="grid place-items-center w-11 h-11 rounded-full border border-white/20 hover:bg-white hover:text-[#0D0C14] transition-colors"><ArrowLeft size={18} /></button>
              <p className="text-center min-w-[180px]">
                <span className="block text-[11px] tracking-[0.18em] uppercase text-white/50">{current.tag}</span>
                <span className="block text-[18px] font-semibold">{current.title}</span>
              </p>
              <button onClick={() => step(1)} aria-label="Next" className="grid place-items-center w-11 h-11 rounded-full border border-white/20 hover:bg-white hover:text-[#0D0C14] transition-colors"><ArrowRight size={18} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
