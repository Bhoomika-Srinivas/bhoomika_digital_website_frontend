import { useId } from 'react';
import { Arcs, M, Mark, Stack, Word, type ArtProps } from './parts';

// Signs, spaces and event products. Every drawing uses a 400 x 400 canvas.

function Person({ x, y, h, color = M.dark }: { x: number; y: number; h: number; color?: string }) {
  const s = h / 100;
  return (
    <g transform={`translate(${x} ${y - h}) scale(${s})`} fill={color} opacity={0.85}>
      <circle cx={0} cy={9} r={9} />
      <path d="M-13 24q13-8 26 0l3 36h-6l-2 40h-7l-1-34-1 34h-7l-2-40h-6z" />
    </g>
  );
}

export function Banner({ b, v }: ArtProps) {
  const cloth = v === 'cloth';
  const d = cloth ? 'M36 112q82 22 164 0t164 0v164q-82-22-164 0t-164 0z' : 'M36 112h328v164H36z';
  return (
    <g>
      <path d="M36 112 6 78M364 112l30-34M36 276 6 310M364 276l30 34" stroke={M.paper} strokeWidth={3} />
      <path d={d} fill={M.shadow} transform="translate(6 14)" />
      <path d={d} fill={b.ink} />
      {!cloth && <Arcs x={246} y={276} w={118} color={M.amber} second={M.paper} />}
      <Mark b={b} cx={84} cy={194} size={64} color={M.paper} />
      <Word b={b} x={126} y={206} w={cloth ? 222 : 180} size={38} color={M.paper} anchor="start" />
      {!cloth && [48, 126, 200, 274, 352].flatMap((x) => [124, 264].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r={4.5} fill={M.metal} stroke={M.dark} strokeWidth={1} />))}
      {cloth && <path d="M118 121v164M282 103v164" stroke="#000" strokeOpacity={0.12} strokeWidth={14} />}
    </g>
  );
}

export function NameBoard({ b }: ArtProps) {
  return (
    <g>
      <rect x={52} y={118} width={312} height={178} rx={4} fill={M.shadow} />
      <rect x={42} y={104} width={316} height={178} rx={4} fill="#fff" opacity={0.86} />
      <path d="M42 104h120L62 282H42z" fill="#fff" opacity={0.7} />
      <Mark b={b} cx={200} cy={158} size={64} color={b.ink} />
      <Word b={b} x={200} y={230} w={250} size={34} color={M.dark} serif />
      <rect x={160} y={248} width={80} height={4} rx={2} fill={M.amber} />
      {[[60, 122], [340, 122], [60, 264], [340, 264]].map(([x, y]) => (
        <g key={`${x}${y}`}><circle cx={x} cy={y} r={9} fill={M.steel} /><circle cx={x - 1.5} cy={y - 1.5} r={6} fill={M.shade} /></g>
      ))}
    </g>
  );
}

export function Sunboard({ b }: ArtProps) {
  return (
    <g>
      <path d="M66 92 316 70v240L66 332z" fill={M.shadow} transform="translate(12 14)" />
      <path d="M316 70l16 8v240l-16-8z" fill={M.line} />
      <path d="M66 92 316 70l16 8L82 100z" fill="#fff" />
      <path d="M66 92 316 70v240L66 332z" fill={b.ink} />
      <g transform="matrix(1 -.088 0 1 0 17)">
        <Stack b={b} cx={191} y={132} w={210} mark={84} size={30} color={M.paper} />
        <rect x={66} y={296} width={250} height={18} fill={M.amber} />
      </g>
    </g>
  );
}

export function Wallpaper({ b }: ArtProps) {
  return (
    <g>
      <rect width={400} height={296} fill={b.ink} />
      <g opacity={0.9}>
        <Arcs x={-40} y={296} w={330} color={M.amber} second={M.paper} />
        <circle cx={330} cy={70} r={92} fill={M.paper} opacity={0.12} />
      </g>
      <Word b={b} x={376} y={112} w={250} size={36} color={M.paper} anchor="end" serif />
      <rect y={296} width={400} height={104} fill="#b98d68" />
      <rect y={290} width={400} height={8} fill={M.paper} />
      <rect x={196} y={252} width={176} height={54} rx={14} fill={M.paper} />
      <rect x={184} y={272} width={200} height={52} rx={12} fill={M.shade} />
      <path d="M200 324v14M368 324v14" stroke={M.dark} strokeWidth={6} />
      <path d="M92 344v-70M92 292q-34-8-38-46 34 4 38 46zM92 282q30-10 32-50-30 10-32 50z" stroke="#2c5148" strokeWidth={3} fill="#3f6f62" />
      <path d="M72 326h40l-6 40H78z" fill={M.paper} />
    </g>
  );
}

export function FloorGraphic({ b }: ArtProps) {
  return (
    <g>
      <rect width={400} height={400} fill="#cfc4b4" />
      <g stroke="#b8ab99" strokeWidth={2}>
        <path d="M0 80h400M0 190h400M0 326h400M200 0v400M70 0-60 400M330 0l130 400" />
      </g>
      <ellipse cx={200} cy={220} rx={158} ry={118} fill={b.ink} />
      <ellipse cx={200} cy={220} rx={146} ry={107} fill="none" stroke={M.paper} strokeWidth={3} />
      <Word b={b} x={200} y={160} w={190} size={24} color={M.paper} />
      <g fill={M.paper}>
        <path d="M156 180c18-4 26 14 23 34-2 16-4 20-4 30h-24c0-16-8-22-8-40 0-12 4-22 13-24zM151 250h24c2 18-2 26-12 26s-13-10-12-26z" />
        <path d="M244 180c-18-4-26 14-23 34 2 16 4 20 4 30h24c0-16 8-22 8-40 0-12-4-22-13-24zM249 250h-24c-2 18 2 26 12 26s13-10 12-26z" />
      </g>
      <text x={200} y={306} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={16} fill={M.paper}>Queue here</text>
    </g>
  );
}

export function Shopfront({ b, v }: ArtProps) {
  const lit = v === 'lit';
  return (
    <g>
      {lit && <rect width={400} height={400} fill="#1a1230" />}
      <rect x={28} y={44} width={344} height={320} fill={lit ? '#38262a' : M.shade} />
      {lit && <rect x={26} y={52} width={348} height={100} rx={12} fill="#ffe9b8" opacity={0.28} />}
      <rect x={40} y={64} width={320} height={76} rx={4} fill={lit ? '#fff7dd' : b.ink} />
      <Mark b={b} cx={82} cy={102} size={46} color={lit ? b.ink : M.paper} />
      <Word b={b} x={114} y={112} w={232} size={32} color={lit ? b.ink : M.paper} anchor="start" />
      {!lit && (
        <g>
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M${40 + i * 40} 152h40v32a20 20 0 0 1-40 0z`} fill={i % 2 ? M.paper : M.amber} />
          ))}
        </g>
      )}
      <rect x={48} y={lit ? 172 : 212} width={184} height={lit ? 160 : 120} fill={lit ? '#ffd98a' : '#a9c0b8'} />
      <rect x={250} y={lit ? 172 : 212} width={98} height={lit ? 192 : 152} fill={lit ? '#e9b865' : '#8fa9a1'} />
      <path d="M299 212v152" stroke={lit ? '#38262a' : M.shade} strokeWidth={5} />
      <Mark b={b} cx={140} cy={lit ? 246 : 270} size={62} color={M.paper} />
      <Person x={326} y={378} h={104} />
      <rect y={364} width={400} height={36} fill={lit ? '#120c1f' : M.steel} />
      <Person x={326} y={384} h={108} color={lit ? '#0c0815' : M.dark} />
    </g>
  );
}

export function ArchGate({ b }: ArtProps) {
  return (
    <g>
      <rect y={340} width={400} height={60} fill="#1d100b" opacity={0.55} />
      <path d="M28 356V150Q28 40 200 40t172 110v206h-56V166q0-62-116-62T84 166v190z" fill="#ffe9b8" opacity={0.3} transform="translate(0 -4)" />
      <path d="M36 356V152Q36 48 200 48t164 104v204h-46V168q0-66-118-66T82 168v188z" fill={M.paper} />
      <path d="M44 356V154Q44 56 200 56t156 98v202h-30V166q0-72-126-72T74 166v190z" fill={b.ink} />
      <rect x={98} y={56} width={204} height={62} rx={6} fill={M.paper} />
      <Word b={b} x={200} y={96} w={184} size={27} color={b.ink} />
      <Mark b={b} cx={59} cy={240} size={26} color={M.paper} /><Mark b={b} cx={341} cy={240} size={26} color={M.paper} />
      <text x={200} y={188} textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight={700} fontSize={34} fill={M.paper}>Welcome</text>
      <Person x={164} y={362} h={96} /><Person x={206} y={368} h={104} /><Person x={244} y={360} h={84} />
    </g>
  );
}

export function Backdrop({ b, v }: ArtProps) {
  const stage = v === 'stage';
  const fold = v === 'fold';
  return (
    <g>
      <rect y={312} width={400} height={88} fill="#1d100b" opacity={0.45} />
      {fold ? (
        <path d="M38 96q162 34 324 0v220q-162-30-324 0z" fill={M.paper} />
      ) : (
        <rect x={38} y={72} width={324} height={stage ? 212 : 244} fill={M.paper} />
      )}
      {stage ? (
        <>
          <rect x={38} y={72} width={324} height={212} fill={b.ink} />
          <Stack b={b} cx={200} y={86} w={270} mark={58} size={34} color={M.paper} serif />
          <path d="M8 284h384l8 52H0z" fill={M.dark} />
          <path d="M8 284h384" stroke={M.amber} strokeWidth={4} />
          <path d="M96 284l-8-54h32l-8 54z" fill={M.paper} /><path d="M106 230l12-22" stroke={M.steel} strokeWidth={3} />
          <path d="M70 0 30 72M330 0l40 72" stroke={M.amber} strokeWidth={2} opacity={0.5} />
          <Person x={244} y={312} h={96} color={M.amber} />
        </>
      ) : (
        <>
          <g>
            {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => (
              (r + c) % 2
                ? <Mark key={`${r}${c}`} b={b} cx={78 + c * 61} cy={(fold ? 146 : 108) + r * (fold ? 42 : 52)} size={28} color={b.ink} />
                : <Word key={`${r}${c}`} b={b} x={78 + c * 61} y={(fold ? 150 : 112) + r * (fold ? 42 : 52)} w={54} size={12} color={b.ink} />
            )))}
          </g>
          {!fold && <path d="M38 72h324M38 60v276M362 60v276" stroke={M.steel} strokeWidth={5} />}
          <Person x={174} y={356} h={156} /><Person x={234} y={362} h={150} color="#7a3322" />
        </>
      )}
    </g>
  );
}

export function Standee({ b, v }: ArtProps) {
  if (v === 'easel') {
    return (
      <g>
        <path d="M200 34 120 372M200 34l80 338M200 40v300" stroke="#8d5a3a" strokeWidth={9} strokeLinecap="round" />
        <rect x={104} y={84} width={200} height={204} fill={M.shadow} transform="translate(6 10)" />
        <rect x={100} y={80} width={200} height={204} fill={M.paper} />
        <rect x={110} y={90} width={180} height={184} fill="none" stroke={b.ink} strokeWidth={2} />
        <Stack b={b} cx={200} y={112} w={156} mark={66} size={24} color={b.ink} serif />
        <text x={200} y={246} textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontStyle="italic" fontSize={18} fill={M.dark}>welcomes you</text>
        <rect x={108} y={286} width={184} height={10} rx={4} fill="#8d5a3a" />
      </g>
    );
  }
  if (v === 'shape') {
    return (
      <g>
        <ellipse cx={204} cy={366} rx={96} ry={13} fill={M.shadow} />
        <path d="M200 18c44 0 62 32 58 66 48 16 58 66 46 116l-14 60 10 104H100l10-104-14-60C84 150 94 100 142 84c-4-34 14-66 58-66z" fill={M.paper} />
        <path d="M200 28c38 0 52 28 48 62 46 14 56 62 46 108l-14 62 10 94H110l10-94-14-62c-10-46 0-94 46-108-4-34 10-62 48-62z" fill={b.ink} />
        <circle cx={200} cy={70} r={31} fill={M.amber} />
        <Mark b={b} cx={200} cy={166} size={80} color={M.paper} />
        <Word b={b} x={200} y={246} w={148} size={26} color={M.paper} />
        <text x={200} y={318} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={16} fill={M.paper}>Meet us here</text>
      </g>
    );
  }
  return (
    <g>
      <ellipse cx={204} cy={366} rx={106} ry={11} fill={M.shadow} />
      <rect x={122} y={24} width={156} height={330} fill={M.paper} />
      <rect x={122} y={24} width={156} height={174} fill={b.ink} />
      <Stack b={b} cx={200} y={58} w={130} mark={72} size={22} color={M.paper} />
      <text x={138} y={230} fontFamily="Fraunces, Georgia, serif" fontWeight={700} fontSize={23} fill={M.dark}>
        <tspan x={138}>Print that</tspan><tspan x={138} dy={26}>gets seen.</tspan>
      </text>
      <Arcs x={122} y={354} w={156} color={b.ink} />
      <rect x={112} y={352} width={176} height={13} rx={4} fill={M.metal} />
      <rect x={118} y={18} width={164} height={7} rx={3} fill={M.metal} />
    </g>
  );
}

export function Canopy({ b }: ArtProps) {
  return (
    <g>
      <ellipse cx={200} cy={364} rx={176} ry={14} fill={M.shadow} />
      <path d="M58 180v184M342 180v184M112 170v160M288 170v160" stroke={M.paper} strokeWidth={8} />
      <path d="M200 34 366 146H34z" fill={b.ink} />
      <path d="M200 34 262 146H138z" fill="#fff" opacity={0.14} />
      <path d="M34 146h332v44H34z" fill={b.ink} /><path d="M34 146h332v44H34z" fill="#000" opacity={0.16} />
      <Word b={b} x={200} y={177} w={290} size={27} color={M.paper} />
      <Mark b={b} cx={200} cy={108} size={42} color={M.paper} />
      <rect x={92} y={268} width={216} height={96} fill={M.paper} />
      <rect x={82} y={258} width={236} height={14} fill={M.shade} />
      <Mark b={b} cx={200} cy={318} size={58} color={b.ink} />
      <Person x={150} y={258} h={64} /><Person x={246} y={258} h={60} />
    </g>
  );
}

export function PromoTable({ b, v }: ArtProps) {
  if (v === 'cloth') {
    return (
      <g>
        <ellipse cx={200} cy={340} rx={172} ry={14} fill={M.shadow} />
        <path d="M70 152h260l34 46H36z" fill={M.paper} />
        <path d="M36 198h328v138q-28 8-55 0t-55 0-54 0-55 0-55 0-54 0z" fill={b.ink} />
        <path d="M160 152h80l12 46h-104z" fill={b.ink} opacity={0.3} />
        <Stack b={b} cx={200} y={210} w={260} mark={56} size={30} color={M.paper} />
      </g>
    );
  }
  return (
    <g>
      <ellipse cx={200} cy={366} rx={126} ry={12} fill={M.shadow} />
      <path d="M112 40v160M288 40v160" stroke={M.paper} strokeWidth={6} />
      <rect x={92} y={30} width={216} height={62} rx={5} fill={b.ink} />
      <Word b={b} x={200} y={70} w={190} size={27} color={M.paper} />
      <path d="M88 196h224v162q-112 18-224 0z" fill={M.paper} />
      <path d="M88 312h224v46q-112 18-224 0z" fill={b.ink} />
      <Mark b={b} cx={200} cy={256} size={80} color={b.ink} />
      <ellipse cx={200} cy={196} rx={122} ry={13} fill={M.shade} />
    </g>
  );
}

export function Flag({ b }: ArtProps) {
  return (
    <g>
      <ellipse cx={182} cy={368} rx={92} ry={10} fill={M.shadow} />
      <path d="M132 366V70q0-52 62-52" stroke={M.paper} strokeWidth={6} fill="none" />
      <path d="M137 74q2-50 60-50 74 6 74 96 0 96-44 190H137z" fill={b.ink} />
      <path d="M137 262h106q-7 24-16 48h-90z" fill={M.amber} />
      <Mark b={b} cx={198} cy={82} size={58} color={M.paper} />
      <g transform="rotate(90 198 190)"><Word b={b} x={198} y={200} w={126} size={34} color={M.paper} /></g>
      <path d="M92 368h84l-12-13h-60z" fill={M.steel} />
    </g>
  );
}

export function Neon({ b, v }: ArtProps) {
  const id = useId();
  const night = v === 'night';
  const glow = night ? '#8dffc0' : '#ffe2a3';
  const size = Math.min(46, 312 / (b.name.length * 0.6));
  const text = { x: 200, y: 246, textAnchor: 'middle' as const, fontFamily: 'Fraunces, Georgia, serif', fontWeight: 700, fontSize: size };
  return (
    <g>
      <rect width={400} height={400} fill={night ? '#0f1f1c' : '#241318'} />
      <g stroke="#fff" strokeOpacity={0.05} strokeWidth={2}>
        {Array.from({ length: 9 }, (_, r) => <path key={r} d={`M0 ${r * 46 + 20}h400`} />)}
        {Array.from({ length: 9 }, (_, r) => <path key={r} d={`M${(r % 2) * 46 + 40} ${r * 46 + 20}v46M${(r % 2) * 46 + 160} ${r * 46 + 20}v46M${(r % 2) * 46 + 280} ${r * 46 + 20}v46`} />)}
      </g>
      <radialGradient id={id}>
        <stop offset="0" stopColor={glow} stopOpacity={0.34} />
        <stop offset="0.5" stopColor={glow} stopOpacity={0.12} />
        <stop offset="1" stopColor={glow} stopOpacity={0} />
      </radialGradient>
      <ellipse cx={200} cy={204} rx={250} ry={180} fill={`url(#${id})`} />
      <Mark b={b} cx={200} cy={148} size={90} color={glow} />
      <text {...text} fill="none" stroke={glow} strokeOpacity={0.16} strokeWidth={18} strokeLinejoin="round">{b.name}</text>
      <text {...text} fill="none" stroke={glow} strokeOpacity={0.35} strokeWidth={8} strokeLinejoin="round">{b.name}</text>
      <text {...text} fill="#fffdf4">{b.name}</text>
      <path d="M120 284h160" stroke={glow} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

export function Lollipop({ b }: ArtProps) {
  return (
    <g>
      <rect x={0} y={0} width={64} height={400} fill={M.shade} />
      <path d="M0 60h64M0 130h64M0 200h64M0 270h64M0 340h64M32 60v70M20 130v70M44 200v70M26 270v70" stroke={M.line} strokeWidth={3} />
      <path d="M64 188h46" stroke={M.dark} strokeWidth={14} /><rect x={60} y={150} width={12} height={76} fill={M.dark} />
      <circle cx={242} cy={208} r={142} fill={M.shadow} />
      <circle cx={232} cy={196} r={142} fill={M.dark} /><circle cx={226} cy={194} r={138} fill={M.paper} />
      <circle cx={226} cy={194} r={122} fill={b.ink} />
      <Stack b={b} cx={226} y={122} w={196} mark={86} size={30} color={M.paper} />
      <text x={226} y={270} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={15} fill={M.paper}>Open today</text>
    </g>
  );
}

export function Glass({ b, v }: ArtProps) {
  const oneWay = v === 'oneway';
  const printed = v === 'print';
  return (
    <g>
      <rect width={400} height={400} fill="#7f9a92" />
      <rect y={330} width={400} height={70} fill="#5d776f" />
      <g opacity={0.65}>
        <rect x={60} y={246} width={130} height={10} fill={M.dark} /><path d="M76 256v80M176 256v80" stroke={M.dark} strokeWidth={6} />
        <rect x={98} y={196} width={62} height={42} rx={3} fill={M.dark} />
        <Person x={262} y={344} h={170} />
      </g>
      <rect x={30} y={34} width={340} height={318} fill="#dff0ea" opacity={0.28} />
      {oneWay ? (
        <>
          <rect x={30} y={34} width={340} height={318} fill={b.ink} opacity={0.93} />
          <g fill="#000" opacity={0.2}>
            {Array.from({ length: 12 }, (_, r) => Array.from({ length: 13 }, (_, c) => <circle key={`${r}-${c}`} cx={44 + c * 26} cy={48 + r * 26} r={3.5} />))}
          </g>
          <Stack b={b} cx={161} y={118} w={222} mark={96} size={34} color={M.paper} />
        </>
      ) : printed ? (
        <>
          <Arcs x={30} y={352} w={340} color={b.ink} />
          <Word b={b} x={54} y={94} w={220} size={36} color={M.paper} anchor="start" serif />
        </>
      ) : (
        <>
          <rect x={30} y={112} width={340} height={164} fill="#fff" opacity={0.86} />
          <rect x={30} y={98} width={340} height={5} fill="#fff" opacity={0.8} /><rect x={30} y={285} width={340} height={5} fill="#fff" opacity={0.8} />
          <Stack b={b} cx={161} y={134} w={222} mark={74} size={32} color={b.ink} />
        </>
      )}
      <path d="M30 34h340v318H30zM296 34v318" stroke={M.dark} strokeWidth={8} fill="none" opacity={0.9} />
      <path d="M308 170v64M284 170v64" stroke={M.shade} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
}
