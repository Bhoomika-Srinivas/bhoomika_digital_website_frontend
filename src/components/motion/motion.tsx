import { useRef, type ReactNode, type CSSProperties } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'motion/react';

// Shared motion building blocks. Everything animates transform and opacity
// only, so it stays smooth on phones. <MotionConfig reducedMotion="user"> in
// the root layout turns the movement off for visitors who ask for less motion.

const EASE = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its content in once it scrolls into view. */
export function Reveal({
  children, delay = 0, y = 32, className, style, as = 'div',
}: {
  children: ReactNode; delay?: number; y?: number; className?: string; style?: CSSProperties;
  as?: 'div' | 'section' | 'li' | 'span';
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

/** A grid or list whose children enter one after another. Wrap each child in <StaggerItem>. */
export function Stagger({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} variants={staggerChild}>
      {children}
    </motion.div>
  );
}

/**
 * Headline whose words rise out of a mask one by one.
 * Pass lines as an array; wrap a word in [brackets] to paint it with `accent`.
 */
export function WordReveal({
  lines, className, style, delay = 0, accent = '#D4007E', inView = false,
}: {
  lines: string[]; className?: string; style?: CSSProperties; delay?: number; accent?: string; inView?: boolean;
}) {
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.5 } }
    : { initial: 'hidden', animate: 'show' };
  return (
    <motion.span className={className} style={{ display: 'block', ...style }} {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}>
      {lines.map((line, li) => (
        <span key={li} style={{ display: 'block' }}>
          {line.split(' ').map((word, wi) => {
            const isAccent = word.startsWith('[') && word.endsWith(']');
            const text = isAccent ? word.slice(1, -1) : word;
            return (
              <span key={wi} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.12em', marginBottom: '-0.12em', paddingRight: isAccent ? '0.08em' : undefined }}>
                <motion.span
                  className={isAccent ? 'font-accent' : undefined}
                  style={{ display: 'inline-block', color: isAccent ? accent : undefined }}
                  variants={{
                    hidden: { y: '110%', rotate: 4 },
                    show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE } },
                  }}
                >
                  {text}
                </motion.span>
                {'\u00A0'}
              </span>
            );
          })}
        </span>
      ))}
    </motion.span>
  );
}

/** Endless horizontal ticker. Content is doubled so the loop is seamless. */
export function Marquee({ children, speed = 38, className, style }: { children: ReactNode; speed?: number; className?: string; style?: CSSProperties }) {
  return (
    <div className={`marquee overflow-hidden ${className ?? ''}`} style={style} aria-hidden="true">
      <div className="marquee-track" style={{ ['--marquee-speed' as string]: `${speed}s` }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center">{children}</div>
      </div>
    </div>
  );
}

/** Moves its content a little slower or faster than the page as you scroll. */
export function Parallax({ children, offset = 60, className, style }: { children: ReactNode; offset?: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <motion.div ref={ref} className={className} style={{ ...style, y }}>
      {children}
    </motion.div>
  );
}

/** Four process-colour bars that draw in from the left. */
export function CmykBar({ className, height = 6 }: { className?: string; height?: number }) {
  const colors = ['#4CC3F0', '#D4007E', '#F4D64A', '#0D0C14'];
  return (
    <motion.div
      className={`flex w-full ${className ?? ''}`}
      style={{ height }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      aria-hidden="true"
    >
      {colors.map((c) => (
        <motion.span
          key={c}
          className="flex-1 origin-left"
          style={{ background: c }}
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } } }}
        />
      ))}
    </motion.div>
  );
}

/** Small eyebrow label with a CMYK dot cluster in front of it. */
export function Eyebrow({ children, dark = false, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.18em] ${className ?? ''}`}
      style={{ color: dark ? 'rgba(255,255,255,0.7)' : '#5E5B6E' }}>
      <span className="flex gap-1" aria-hidden="true">
        {['#4CC3F0', '#D4007E', '#F4D64A'].map((c) => (
          <span key={c} className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />
        ))}
      </span>
      {children}
    </span>
  );
}

/** Corner registration marks around a block, like the trim marks on a print sheet. */
export function CropMarks({ className }: { className?: string }) {
  return (
    <>
      {['tl', 'tr', 'bl', 'br'].map((p) => (
        <span key={p} className={`cm ${p} ${className ?? ''}`} aria-hidden="true" />
      ))}
    </>
  );
}

/** Drifting process-colour blobs for dark backdrops. */
export function InkBlobs({ dim = false }: { dim?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true" style={{ opacity: dim ? 0.55 : 1 }}>
      <span className="ink-blob c" style={{ width: '38vw', height: '38vw', top: '-12%', left: '-8%' }} />
      <span className="ink-blob m" style={{ width: '34vw', height: '34vw', bottom: '-18%', right: '8%' }} />
      <span className="ink-blob y" style={{ width: '22vw', height: '22vw', top: '30%', right: '-6%' }} />
      <span className="ink-blob v" style={{ width: '30vw', height: '30vw', bottom: '-10%', left: '25%' }} />
    </div>
  );
}
