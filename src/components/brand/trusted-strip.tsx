import { motion } from 'motion/react';

// Names of people and businesses the shop has printed for. Text only, no logos.
// To add a name, add one line to this list. Order here is the order on the page.
export const TRUSTED_BY: string[] = [
  'BS Channabasappa',
  'Shantala Wedding Mall',
];

const EASE = [0.16, 1, 0.3, 1] as const;

const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export function TrustedStrip() {
  // Repeat the list so the moving row always fills the screen, however few names there are
  const row = Array.from({ length: Math.max(4, Math.ceil(10 / TRUSTED_BY.length)) }, () => TRUSTED_BY).flat();
  return (
    <section className="relative overflow-hidden border-y border-[#E0DBD1]" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1920px] mx-auto flex items-center gap-4 md:gap-8 py-3.5 md:py-4">
        <p className="shrink-0 pl-5 md:pl-8 lg:pl-10 text-[10.5px] md:text-[11px] font-medium tracking-[0.16em] uppercase text-[#6B6880] leading-tight">
          Trusted across<br className="md:hidden" /> Davanagere
        </p>
        <motion.div
          className="marquee overflow-hidden min-w-0 flex-1" aria-label={`Clients: ${TRUSTED_BY.join(', ')}`}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="marquee-track" style={{ ['--marquee-speed' as string]: '40s' }}>
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                {row.map((name, i) => (
                  <li key={`${name}-${i}`} className="flex items-center gap-2 mr-8 md:mr-12 whitespace-nowrap">
                    <span className="grid place-items-center w-7 h-7 bg-[#2E3347] text-white text-[10px] font-bold tracking-wide">{initials(name)}</span>
                    <span className="text-[13px] md:text-[14px] font-semibold text-[#2E3347]">{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
