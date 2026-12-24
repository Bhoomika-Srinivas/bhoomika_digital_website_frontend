import type { CSSProperties } from 'react';

// Two thin strips of the things we print, crossing at a slight angle and
// running in opposite directions. They pause on hover; visitors who ask for
// less motion see them still.

const ITEMS = [
  'Visiting cards', 'Flex banners', 'Glow sign boards', 'Brochures', 'Standees', 'Letterheads',
  'Vinyl prints', 'Certificates', 'Canopies', 'T-shirts', 'Acrylic boards', 'Frosted film',
];

const DOTS = ['#5FA9C4', '#B23A6E', '#D8B85C'];

function Strip({ tilt, bg, reverse, accent, style }: { tilt: number; bg: string; reverse?: boolean; accent: string; style?: CSSProperties }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((t, i) => (
        <span key={t} className="flex items-center gap-4 md:gap-6 pr-4 md:pr-6 whitespace-nowrap text-white"
          style={{ fontSize: 'clamp(13px, 1.15vw, 16px)', fontWeight: 500 }}>
          <span className={i % 2 ? 'font-accent' : ''} style={i % 2 ? { color: accent } : undefined}>{t}</span>
          <span className="inline-block w-1.5 h-1.5" style={{ background: DOTS[i % 3] }} />
        </span>
      ))}
    </div>
  );
  return (
    <div className="absolute left-[-3%] right-[-3%] top-1/2" style={{ transform: `translateY(-50%) rotate(${tilt}deg)`, ...style }}>
      <div className="marquee overflow-hidden py-2 md:py-2.5" style={{ background: bg }} aria-hidden="true">
        <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`} style={{ ['--marquee-speed' as string]: '50s' }}>
          {row}{row}
        </div>
      </div>
    </div>
  );
}

export function Ticker({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden h-[96px] md:h-[120px] ${className}`} aria-label="What we print">
      <Strip tilt={2} bg="#3A3480" accent="#E7D9A2" reverse />
      <Strip tilt={-2} bg="#14121F" accent="#D8B85C" style={{ zIndex: 1 }} />
    </div>
  );
}
