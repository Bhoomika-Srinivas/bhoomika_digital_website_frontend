import { motion } from 'motion/react';

// Names of people and businesses the shop has printed for. Text only, no logos.
// To add a name, add one line to this list. Order here is the order on the page.
export const TRUSTED_BY: string[] = [
  'BS Channabasappa',
  'Shantala Wedding Mall',
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function TrustedStrip() {
  // Repeat the list so the moving row always fills the screen, however few names there are
  const row = Array.from({ length: Math.max(4, Math.ceil(10 / TRUSTED_BY.length)) }, () => TRUSTED_BY).flat();
  return (
    <section className="relative overflow-hidden text-[#0D0C14] border-y border-[#E4E1DA]" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1920px] mx-auto flex items-center gap-4 md:gap-8 py-3.5 md:py-4">
        <p className="shrink-0 pl-5 md:pl-8 lg:pl-10 text-[10px] md:text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#8A879A] leading-tight">
          Trusted across<br className="md:hidden" /> Davanagere
        </p>
        <span className="w-px h-6 bg-[#D9D5CC] shrink-0" />
        <motion.div
          className="marquee overflow-hidden min-w-0 flex-1 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]" aria-label={`Clients: ${TRUSTED_BY.join(', ')}`}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="marquee-track" style={{ ['--marquee-speed' as string]: '45s' }}>
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                {row.map((name, i) => (
                  <li key={`${name}-${i}`} className="flex items-center whitespace-nowrap">
                    <span className="text-[13px] md:text-[14px] font-semibold tracking-[0.01em] text-[#3A3848]">{name}</span>
                    <span className="mx-6 md:mx-9 w-1 h-1 bg-[#B9B5AC]" aria-hidden="true" />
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
