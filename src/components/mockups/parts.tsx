import { MARK_PATH, MARK_VIEWBOX } from '@/components/brand/brand-mark';

/** Fixed colours of the mockup world. The ink colour comes from the visitor. */
export const M = {
  paper: '#fffdf8',
  shade: '#ece3d5',
  line:  '#cfc4b4',
  dark:  '#2a1710',
  amber: '#dca87c',
  metal: '#a9a39a',
  steel: '#6f6a64',
  shadow: 'rgba(30,12,6,0.18)',
};

export interface Brand {
  name: string;
  ink: string;
  /** True when the visitor typed their own name, so our logo must not be used. */
  own: boolean;
}

export interface ArtProps {
  b: Brand;
  /** Lets one drawing serve several related products. */
  v?: string;
}

/** Largest font size, up to max, at which the text fits the width. */
function fit(text: string, width: number, max: number, em = 0.62) {
  return Math.min(max, width / (Math.max(text.length, 1) * em));
}

export function Mark({ b, cx, cy, size, color }: { b: Brand; cx: number; cy: number; size: number; color: string }) {
  if (b.own) {
    return (
      <g>
        <circle cx={cx} cy={cy} r={size / 2 - size * 0.04} fill="none" stroke={color} strokeWidth={size * 0.08} />
        <text x={cx} y={cy + size * 0.19} textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight={700} fontSize={size * 0.54} fill={color}>
          {b.name.charAt(0).toUpperCase()}
        </text>
      </g>
    );
  }
  return (
    <svg x={cx - size / 2} y={cy - size / 2} width={size} height={size} viewBox={MARK_VIEWBOX}>
      <path fillRule="evenodd" d={MARK_PATH} fill={color} />
    </svg>
  );
}

export function Word({ b, x, y, w, size, color, anchor = 'middle', serif }: {
  b: Brand; x: number; y: number; w: number; size: number; color: string; anchor?: 'start' | 'middle' | 'end'; serif?: boolean;
}) {
  return (
    <text
      x={x} y={y} textAnchor={anchor} fill={color}
      fontFamily={serif ? 'Fraunces, Georgia, serif' : 'Inter, system-ui, sans-serif'}
      fontWeight={serif ? 700 : 800}
      fontSize={fit(b.name, w, size)}
      letterSpacing={serif ? '-0.01em' : '-0.02em'}
    >
      {b.name}
    </text>
  );
}

/** Mark above name, centred on cx. */
export function Stack({ b, cx, y, w, mark, size, color, serif }: {
  b: Brand; cx: number; y: number; w: number; mark: number; size: number; color: string; serif?: boolean;
}) {
  return (
    <g>
      <Mark b={b} cx={cx} cy={y + mark / 2} size={mark} color={color} />
      <Word b={b} x={cx} y={y + mark + size * 1.15} w={w} size={size} color={color} serif={serif} />
    </g>
  );
}

/** Ruled lines standing in for body copy. */
export function Lines({ x, y, w, n, gap = 12, color = M.line, h = 3 }: { x: number; y: number; w: number; n: number; gap?: number; color?: string; h?: number }) {
  return (
    <g fill={color}>
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={x} y={y + i * gap} width={i === n - 1 && n > 1 ? w * 0.6 : w} height={h} rx={h / 2} />
      ))}
    </g>
  );
}

/** Overlapping arcs from the Bhoomika banner artwork, used as the print pattern. */
export function Arcs({ x, y, w, color, second = M.dark }: { x: number; y: number; w: number; color: string; second?: string }) {
  const r = w / 3;
  return (
    <g>
      <path d={`M${x} ${y} a${r} ${r} 0 0 1 ${2 * r} 0z`} fill={color} opacity={0.35} />
      <path d={`M${x + r} ${y} a${r} ${r} 0 0 1 ${2 * r} 0z`} fill={color} />
      <path d={`M${x + 2 * r} ${y} a${r} ${r} 0 0 1 ${r} ${-r} v${r}z`} fill={second} />
    </g>
  );
}
