import { motion } from 'motion/react';

// Brands the shop has worked with, shown as a slowly moving row of logo tiles.
// To add one: put the logo file in public/brands/ and add a line here, for example
//   { name: 'Shantala Wedding Mall', logo: '/brands/shantala.png' },
// A brand with no logo yet shows its name in the tile instead.
export const BRANDS: { name: string; logo?: string }[] = [
  { name: 'BS Channabasappa' },
  { name: 'Shantala Wedding Mall' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

function BrandTile({ name, logo }: { name: string; logo?: string }) {
  return (
    <li className="shrink-0 mr-2.5 md:mr-3">
      <div className="group grid place-items-center w-[148px] h-[72px] md:w-[188px] md:h-[92px] px-4 bg-white border border-[#E4E1DA] transition-[border-color,transform] duration-500 hover:border-[#0D0C14]/30 hover:-translate-y-0.5">
        {logo ? (
          <img src={logo} alt={name} loading="lazy" className="max-h-[42px] md:max-h-[54px] max-w-full object-contain grayscale opacity-80 transition duration-500 group-hover:grayscale-0 group-hover:opacity-100" />
        ) : (
          <span className="font-display text-center text-[13px] md:text-[15px] leading-tight text-[#2E3347]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{name}</span>
        )}
      </div>
    </li>
  );
}

export function BrandsStrip() {
  // Repeat the list so the moving row always fills the screen, however few brands there are
  const row = Array.from({ length: Math.max(3, Math.ceil(12 / BRANDS.length)) }, () => BRANDS).flat();
  return (
    <section className="relative overflow-hidden text-[#0D0C14] py-8 md:py-12" style={{ background: '#F5F3EE' }}>
      <div className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 mb-4 md:mb-6">
        <h2 className="font-display" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
          Brands we have <span className="font-accent">worked with.</span>
        </h2>
      </div>
      <motion.div
        className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]" aria-label={`Brands: ${BRANDS.map((b) => b.name).join(', ')}`}
        initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="marquee-track" style={{ ['--marquee-speed' as string]: '50s' }}>
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
              {row.map((b, i) => <BrandTile key={`${b.name}-${i}`} {...b} />)}
            </ul>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
