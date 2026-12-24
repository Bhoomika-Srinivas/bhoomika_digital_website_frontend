import type { CSSProperties } from 'react';

// Two strips, one thin and one thick, of the things we print, crossing at a slight angle and
// running in opposite directions. They pause on hover; visitors who ask for
// less motion see them still.

const ITEMS = [
  'Visiting cards', 'Flex banners', 'Glow sign boards', 'Brochures', 'Standees', 'Letterheads',
  'Vinyl prints', 'Certificates', 'Canopies', 'T-shirts', 'Acrylic boards', 'Frosted film',
];

function Strip({ tilt, bg, ink, reverse, accent, dot, style, thick = false }: { tilt: number; bg: string; ink: string; reverse?: boolean; accent: string; dot: string; style?: CSSProperties; thick?: boolean }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((t, i) => (
        <span key={t} className="flex items-center gap-4 md:gap-6 pr-4 md:pr-6 whitespace-nowrap"
          style={{ color: ink, fontSize: thick ? 'clamp(17px, 1.7vw, 24px)' : 'clamp(10.5px, 0.8vw, 12px)', fontWeight: thick ? 600 : 500, letterSpacing: thick ? '-0.01em' : '0.04em' }}>
          <span className={i % 2 ? 'font-accent' : ''} style={i % 2 ? { color: accent } : undefined}>{t}</span>
          <span className={thick ? 'inline-block w-2 h-2' : 'inline-block w-1 h-1'} style={{ background: dot }} />
        </span>
      ))}
    </div>
  );
  return (
    <div className="absolute left-[-6%] right-[-6%]" style={{ transform: `translateY(-50%) rotate(${tilt}deg)`, top: '50%', ...style }}>
      <div className={`marquee overflow-hidden ${thick ? 'py-3 md:py-4' : 'py-1 md:py-1.5'}`} style={{ background: bg }} aria-hidden="true">
        <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`} style={{ ['--marquee-speed' as string]: thick ? '60s' : '40s' }}>
          {row}{row}
        </div>
      </div>
    </div>
  );
}

export function Ticker({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden h-[112px] md:h-[150px] ${className}`} aria-label="What we print">
      {/* The thin band sits higher and the thick one lower, so both show as they cross */}
      <Strip tilt={3} bg="#FFFFFF" ink="#0D0C14" accent="#5E5B6E" dot="#B9B5AC" reverse style={{ top: '30%', zIndex: 2, boxShadow: '0 0 0 1px #E4E1DA' }} />
      <Strip tilt={-2} bg="#0D0C14" ink="#FFFFFF" accent="rgba(255,255,255,0.7)" dot="rgba(255,255,255,0.35)" style={{ top: '62%', zIndex: 1 }} thick />
    </div>
  );
}
