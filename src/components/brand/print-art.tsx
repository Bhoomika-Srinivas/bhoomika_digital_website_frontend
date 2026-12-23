import { visualFor } from '@/config/category-visuals';

// A designed stand-in for product photos: a printed sheet on a colour field,
// with halftone dots, trim marks and a CMYK colour strip. It is drawn in CSS,
// so it costs nothing to load and every product gets a consistent look.
// Swap in real product photography by giving the product an `image`.

interface PrintArtProps {
  category: string;
  title: string;
  /** Seeds small variations (tilt, dot position) so neighbouring tiles differ. */
  seed?: string;
  className?: string;
  size?: 'sm' | 'lg';
  /** Keep the category colour as the background (no tone variation) */
  plain?: boolean;
}

const longest = (t: string) => Math.max(...t.split(/\s+/).map((w) => w.length));

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function PrintArt({ category, title, seed, className, size = 'sm', plain = false }: PrintArtProps) {
  const v = visualFor(category);
  const Icon = v.icon;
  const h = hash(seed ?? title);
  const tilt = ((h % 7) - 3) * 1.1;          // -3.3° … 3.3°
  const dotX = 15 + (h % 60);                  // halftone spot position
  const dotY = 10 + ((h >> 3) % 60);
  const big = size === 'lg';
  // Three sheet layouts so a grid of products doesn't look like one tile repeated
  const layout = (h >> 2) % 3; // 0 portrait, 1 landscape, 2 stacked
  // Background: the category colour, ink, or paper, so neighbours differ
  const tone = plain ? 0 : (h >> 4) % 3;
  const alt = v.bg === '#0D0C14' ? '#1D2747' : '#0D0C14';
  const bg = tone === 1 ? alt : tone === 2 ? '#E7E3DA' : v.bg;
  const dots = tone === 0 ? v.accent : v.bg === '#0D0C14' ? v.accent : v.bg;
  const fg = tone === 1 ? '#ffffff' : tone === 2 ? '#0D0C14' : v.ink;

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className ?? ''}`}
      style={{ background: bg, color: fg }}
      role="img"
      aria-label={title}
    >
      {/* Halftone glow */}
      <div
        className="absolute inset-0 halftone"
        style={{
          color: dots,
          opacity: 0.32,
          WebkitMaskImage: `radial-gradient(circle at ${dotX}% ${dotY}%, black 0%, transparent 55%)`,
          maskImage: `radial-gradient(circle at ${dotX}% ${dotY}%, black 0%, transparent 55%)`,
        }}
      />
      {/* Big background icon */}
      <Icon
        className="absolute pointer-events-none"
        strokeWidth={1}
        style={{ right: '-12%', bottom: '-14%', width: '70%', height: '70%', opacity: 0.12 }}
      />

      {/* The printed sheet */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ paddingBottom: big ? '4%' : '0' }}>
        <div
          className="relative crop-marks print-sheet"
          style={{
            height: layout === 1 ? (big ? '50%' : '46%') : (big ? '66%' : '62%'),
            aspectRatio: layout === 1 ? '5 / 4' : '4 / 5',
            maxWidth: layout === 1 ? '82%' : '74%',
            containerType: 'inline-size',
            ['--tilt' as string]: `${tilt}deg`,
            color: fg,
          }}
        >
          <span className="cm tl" /><span className="cm tr" /><span className="cm bl" /><span className="cm br" />
          {layout === 2 && (
            <span className="absolute inset-0" aria-hidden="true"
              style={{ background: v.accent, transform: `translate(10%, -7%) rotate(${tilt > 0 ? 7 : -7}deg)`, boxShadow: '0 18px 40px -18px rgba(0,0,0,0.45)' }} />
          )}
          <div
            className="relative w-full h-full flex flex-col justify-between overflow-hidden"
            style={{
              background: '#FBFAF7',
              color: '#0D0C14',
              boxShadow: '0 14px 30px -18px rgba(0,0,0,0.45)',
              padding: '11%',
            }}
          >
            <div className="flex items-center justify-between">
              <Icon size={big ? 24 : 16} strokeWidth={2} style={{ color: v.bg === '#0D0C14' ? '#2D24B5' : ['#E8CF6A', '#D5E6EC'].includes(v.bg) ? v.accent : v.bg }} />
              <div className="flex gap-[3px]">
                {['#4CC3F0', '#D4007E', '#F4D64A', '#0D0C14'].map((c) => (
                  <span key={c} style={{ background: c, width: big ? 8 : 5, height: big ? 8 : 5 }} />
                ))}
              </div>
            </div>
            <p
              className="font-display"
              style={{
                fontWeight: 600,
                                fontSize: `clamp(9px, ${longest(title) > 9 ? 9.5 : 11.5}cqw, 40px)`,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                overflowWrap: 'break-word',
                hyphens: 'auto',
              }}
            >
              {title}
            </p>
            <div className="space-y-[4px]" aria-hidden="true">
              <span className="block h-[3px] w-full" style={{ background: '#0D0C14', opacity: 0.12 }} />
              <span className="block h-[3px] w-2/3" style={{ background: '#0D0C14', opacity: 0.12 }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
