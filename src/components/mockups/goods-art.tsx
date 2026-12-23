import { Arcs, M, Mark, Stack, Word, type ArtProps } from './parts';

// Apparel and wall decor. Every drawing uses a 400 x 400 canvas.

export function Tee({ b, v }: ArtProps) {
  const polo = v === 'polo';
  const vneck = v === 'v';
  const body = 'M142 56 70 88 26 172l56 28 18-30v182h200V170l18 30 56-28-44-84-72-32q-58 34-116 0z';
  const cloth = polo ? b.ink : M.paper;
  const ink = polo ? M.paper : b.ink;
  return (
    <g>
      <path d={body} fill={M.shadow} transform="translate(8 12)" />
      <path d={body} fill={cloth} />
      <path d="M100 170v182h26V150zM300 170v182h-26V150z" fill="#000" opacity={0.06} />
      {polo ? (
        <>
          <path d="M142 56q58 34 116 0l10 24-44 26-24-22-24 22-44-26z" fill="#000" opacity={0.25} />
          <path d="M190 84h20v72h-20z" fill="#000" opacity={0.16} /><circle cx={200} cy={108} r={3} fill={M.paper} /><circle cx={200} cy={132} r={3} fill={M.paper} />
          <Mark b={b} cx={250} cy={144} size={36} color={ink} />
          <Word b={b} x={250} y={176} w={74} size={11} color={ink} />
          <path d="M48 180l40 20M352 180l-40 20" stroke={M.amber} strokeWidth={5} />
        </>
      ) : (
        <>
          <path d={vneck ? 'M142 56l58 62 58-62' : 'M142 56q58 62 116 0'} fill={M.shade} stroke={b.ink} strokeWidth={6} />
          <Stack b={b} cx={200} y={150} w={152} mark={88} size={26} color={ink} />
        </>
      )}
    </g>
  );
}

export function Cap({ b }: ArtProps) {
  return (
    <g>
      <ellipse cx={196} cy={312} rx={164} ry={15} fill={M.shadow} />
      <path d="M70 254C62 142 122 78 208 78s138 70 130 176z" fill={b.ink} />
      <path d="M208 78c-60 30-76 96-74 176M208 78c62 30 80 96 78 176" stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" />
      <circle cx={208} cy={78} r={9} fill={M.amber} />
      <path d="M62 250q140-30 282 4 6 26-14 28-150-30-262 26-46 6-34-22 10-22 28-36z" fill={M.dark} />
      <path d="M62 250q140-30 282 4l1 9Q200 232 52 264z" fill={M.amber} />
      <Mark b={b} cx={210} cy={158} size={72} color={M.paper} />
      <Word b={b} x={210} y={216} w={136} size={19} color={M.paper} />
    </g>
  );
}

export function Umbrella({ b, v }: ArtProps) {
  const fold = v === 'fold';
  return (
    <g transform={fold ? 'rotate(-8 200 200)' : undefined}>
      <path d={fold ? 'M200 200v130q0 14-14 14h-12' : 'M200 196v148q0 26-24 26t-24-24'} stroke={M.dark} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M200 34v26" stroke={M.dark} strokeWidth={7} strokeLinecap="round" />
      <path d="M26 212C32 116 104 56 200 56s168 60 174 156q-26-24-58 0-28-24-58 0-29-24-58 0-29-24-58 0-30-24-58 0-32-24-58 0z" fill={b.ink} />
      <path d="M200 56c-62 28-94 86-116 156q28-24 58 0c8-66 26-116 58-156zM200 56c62 28 94 86 116 156q-28-24-58 0C250 146 232 96 200 56z" fill={M.paper} opacity={0.95} />
      <Mark b={b} cx={200} cy={148} size={50} color={M.paper} />
      <g transform="rotate(38 330 160)"><Word b={b} x={322} y={164} w={84} size={13} color={M.paper} /></g>
      <Word b={b} x={200} y={192} w={98} size={13} color={M.paper} />
    </g>
  );
}

/** The scene inside photo frames: hills and sun in ink, so no stock photo is implied. */
function Picture({ x, y, w, h, ink }: { x: number; y: number; w: number; h: number; ink: string }) {
  return (
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      <rect width={100} height={100} fill="#f3d5b5" /><circle cx={66} cy={36} r={13} fill="#fff6e4" />
      <path d="M0 62 26 38l22 22 18-14 34 30v24H0z" fill={ink} opacity={0.45} />
      <path d="M0 80q28-18 52-6t48-4v30H0z" fill={ink} />
    </svg>
  );
}

function Map({ x, y, w, h, ink }: { x: number; y: number; w: number; h: number; ink: string }) {
  return (
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      <rect width={100} height={100} fill={M.paper} /><path d="M-5 70Q30 46 50 62t60-20" stroke="#a9c0b8" strokeWidth={12} fill="none" />
      <path d="M20 0v100M0 26h100M64 0l12 100M0 88h100M42 0l-8 100M0 50l100-40" stroke={ink} strokeWidth={1.6} opacity={0.6} />
      <path d="M50 58c-9-13-12-17-12-23a12 12 0 0 1 24 0c0 6-3 10-12 23z" fill="#d6231c" /><circle cx={50} cy={35} r={4.5} fill={M.paper} />
    </svg>
  );
}

export function Frame({ b, v }: ArtProps) {
  if (v === 'gallery') {
    const set: [number, number, number, number][] = [[44, 60, 128, 164], [188, 60, 168, 100], [188, 176, 76, 164], [280, 176, 76, 76], [280, 268, 76, 72], [44, 240, 128, 100]];
    return (
      <g>
        {set.map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x + 5} y={y + 8} width={w} height={h} fill={M.shadow} />
            <rect x={x} y={y} width={w} height={h} fill={M.dark} /><rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill={M.paper} />
            {i === 3 ? <Mark b={b} cx={x + w / 2} cy={y + h / 2} size={42} color={b.ink} /> : <Picture x={x + 14} y={y + 14} w={w - 28} h={h - 28} ink={b.ink} />}
          </g>
        ))}
      </g>
    );
  }
  const acrylic = v === 'acrylic' || v === 'clear' || v === 'reverse';
  const outer = v === 'matte' ? M.dark : v === 'map' ? '#8d5a3a' : v === 'wall' ? M.paper : M.amber;
  return (
    <g>
      <rect x={72} y={58} width={270} height={304} rx={acrylic ? 8 : 0} fill={M.shadow} />
      {acrylic ? (
        <>
          <rect x={62} y={46} width={276} height={304} rx={8} fill="#fff" opacity={v === 'clear' ? 0.55 : 0.9} />
          <Picture x={v === 'reverse' ? 62 : 86} y={v === 'reverse' ? 46 : 70} w={v === 'reverse' ? 276 : 228} h={v === 'reverse' ? 304 : 256} ink={b.ink} />
          <path d="M62 54a8 8 0 0 1 8-8h120L62 226z" fill="#fff" opacity={0.22} />
          {[[76, 60], [324, 60], [76, 336], [324, 336]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={6} fill={M.steel} stroke={M.paper} strokeWidth={2} />)}
        </>
      ) : (
        <>
          <rect x={62} y={46} width={276} height={304} fill={outer} />
          <path d="M62 46h276l-20 20H82zM62 350h276l-20-20H82z" fill="#000" opacity={0.1} />
          <rect x={82} y={66} width={236} height={264} fill={M.paper} />
          {v === 'map'
            ? <Map x={102} y={86} w={196} h={196} ink={b.ink} />
            : <Picture x={106} y={90} w={188} h={v === 'wall' ? 216 : 190} ink={b.ink} />}
          {v !== 'wall' && <Word b={b} x={200} y={312} w={180} size={17} color={M.dark} serif />}
        </>
      )}
    </g>
  );
}

export function Canvas({ b, v }: ArtProps) {
  if (v === 'roll') {
    return (
      <g>
        <path d="M92 92h230v250q-110-26-230 0z" fill={M.shadow} transform="translate(8 10)" />
        <path d="M92 80h230v256q-110-26-230 0z" fill={M.paper} />
        <Picture x={108} y={100} w={198} h={206} ink={b.ink} />
        <rect x={74} y={60} width={266} height={36} rx={18} fill={M.shade} /><ellipse cx={336} cy={78} rx={9} ry={18} fill={M.line} /><ellipse cx={336} cy={78} rx={4} ry={9} fill={M.steel} />
      </g>
    );
  }
  return (
    <g>
      <path d="M58 88 310 66v248L58 336z" fill={M.shadow} transform="translate(16 16)" />
      <path d="M310 66l28 14v246l-28-12z" fill={b.ink} /><path d="M310 66l28 14v246l-28-12z" fill="#000" opacity={0.3} />
      <g transform="matrix(1 -.088 0 1 0 27.5)"><Picture x={58} y={66} w={252} h={248} ink={b.ink} /></g>
    </g>
  );
}

export function Clock({ b }: ArtProps) {
  return (
    <g>
      <circle cx={210} cy={214} r={156} fill={M.shadow} /><circle cx={200} cy={200} r={156} fill={M.paper} /><circle cx={200} cy={200} r={142} fill={b.ink} />
      <g stroke={M.paper} strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M200 70v14" strokeWidth={i % 3 ? 4 : 9} transform={`rotate(${i * 30} 200 200)`} />)}
      </g>
      <Mark b={b} cx={200} cy={138} size={42} color={M.amber} />
      <Word b={b} x={200} y={272} w={134} size={17} color={M.paper} />
      <path d="M200 200 146 168" stroke={M.paper} strokeWidth={9} strokeLinecap="round" /><path d="M200 200 266 128" stroke={M.paper} strokeWidth={6} strokeLinecap="round" />
      <circle cx={200} cy={200} r={9} fill={M.amber} />
    </g>
  );
}

export function PrintRoll({ b }: ArtProps) {
  return (
    <g>
      <ellipse cx={206} cy={346} rx={150} ry={12} fill={M.shadow} />
      <rect x={50} y={92} width={300} height={62} rx={10} fill={M.dark} /><rect x={50} y={132} width={300} height={8} fill={b.ink} />
      <path d="M76 154h248v150q-124 34-248 0z" fill={M.paper} />
      <Stack b={b} cx={200} y={168} w={210} mark={54} size={26} color={b.ink} />
      <Arcs x={236} y={302} w={88} color={b.ink} />
      <path d="M62 154v190M338 154v190" stroke={M.steel} strokeWidth={10} />
    </g>
  );
}
