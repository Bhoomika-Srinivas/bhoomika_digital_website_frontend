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
    <section data-nav="dark" className="relative overflow-hidden text-white" style={{ background: '#2E3347' }}>
      <div className="max-w-[1920px] mx-auto flex items-center gap-4 md:gap-8 py-4 md:py-5">
        <p className="shrink-0 pl-5 md:pl-8 lg:pl-10 text-[10.5px] md:text-[11px] font-medium tracking-[0.18em] uppercase text-white/55 leading-tight">
          Trusted across<br className="md:hidden" /> Davanagere
        </p>
        <span className="hidden md:block w-px h-8 bg-white/15 shrink-0" />
        <motion.div
          className="marquee overflow-hidden min-w-0 flex-1 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-label={`Clients: ${TRUSTED_BY.join(', ')}`}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="marquee-track" style={{ ['--marquee-speed' as string]: '40s' }}>
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                {row.map((name, i) => (
                  <li key={`${name}-${i}`} className="flex items-center gap-2.5 mr-10 md:mr-14 whitespace-nowrap">
                    <span className="relative grid place-items-center w-9 h-9 md:w-10 md:h-10 border border-white/35 font-display text-[12px] md:text-[13px] tracking-wide" style={{ fontWeight: 700 }}>
                      {initials(name)}
                      <span className="absolute -right-[3px] -bottom-[3px] w-2 h-2 bg-[#C9C3E6]" />
                    </span>
                    <span className="font-display text-[14px] md:text-[16px] text-white/90" style={{ fontWeight: 700, letterSpacing: '-0.01em' }}>{name}</span>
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
