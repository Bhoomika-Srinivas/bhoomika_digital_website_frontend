import { motion } from 'motion/react';
import { Eyebrow } from '@/components/motion/motion';

// Names of people and businesses the shop has printed for. Text only, no logos.
// To add a name, add one line to this list. Order here is the order on the page.
export const TRUSTED_BY: string[] = [
  'BS Channabasappa',
  'Shantala Wedding Mall',
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function TrustedStrip() {
  return (
    <section className="relative overflow-hidden border-y border-[#E0DBD1]" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-8 md:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-10">
        <div className="max-w-xl">
          <Eyebrow>Trusted across Davanagere</Eyebrow>
          <p className="font-display mt-3 text-[18px] md:text-[24px] text-[#0D0C14]" style={{ fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            From corner shops to big names, small orders to <span className="font-accent" style={{ color: '#8E4A6A' }}>giant hoardings.</span>
          </p>
        </div>
        <ul className="flex flex-wrap gap-2 md:justify-end">
          {TRUSTED_BY.map((name, i) => (
            <motion.li
              key={name}
              className="px-4 py-2.5 bg-white border border-[#E0DBD1] font-display text-[15px] md:text-[17px] text-[#0D0C14]"
              style={{ fontWeight: 700, letterSpacing: '-0.01em' }}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
            >
              {name}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
