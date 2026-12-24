import { useRef, type ReactNode, type CSSProperties } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'motion/react';

// Shared motion building blocks. Everything animates transform and opacity
// only, so it stays smooth on phones. <MotionConfig reducedMotion="user"> in
// the root layout turns the movement off for visitors who ask for less motion.

const EASE = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its content in once it scrolls into view. */
export function Reveal({
  children, delay = 0, y = 18, className, style, as = 'div',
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
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.03 } },
};
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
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
  lines, className, style, delay = 0, accent = '#B23A6E', inView = false,
}: {
  lines: string[]; className?: string; style?: CSSProperties; delay?: number; accent?: string; inView?: boolean;
}) {
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.5 } }
    : { initial: 'hidden', animate: 'show' };
  return (
    <motion.span className={className} style={{ display: 'block', ...style }} {...trigger}
   variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: delay } } }}>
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
                    hidden: { y: '105%' },
                    show: { y: '0%', transition: { duration: 0.8, ease: EASE } },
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
  const colors = ['#5FA9C4', '#B23A6E', '#D8B85C', '#0D0C14'];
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

/** Small uppercase label above a heading. */
export function Eyebrow({ children, dark = false, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <span className={`inline-block text-[10.5px] md:text-[12px] font-medium uppercase tracking-[0.16em] md:tracking-[0.18em] ${className ?? ''}`}
      style={{ color: dark ? 'rgba(255,255,255,0.6)' : '#5E5B6E' }}>
      {children}
    </span>
  );
}
