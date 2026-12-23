import { Arcs, Lines, M, Mark, Stack, Word, type ArtProps } from './parts';

// Paper products. Every drawing uses a 400 x 400 canvas.

export function BusinessCards({ b }: ArtProps) {
  return (
    <g>
      <g transform="translate(0 -22) rotate(-9 200 200)">
        <rect x={66} y={92} width={246} height={146} rx={5} fill={M.shadow} transform="translate(8 12)" />
        <rect x={66} y={92} width={246} height={146} rx={5} fill={b.ink} />
        <Stack b={b} cx={189} y={120} w={190} mark={48} size={21} color={M.paper} />
      </g>
      <g transform="translate(6 34) rotate(5 220 260)">
        <rect x={104} y={188} width={246} height={146} rx={5} fill={M.shadow} transform="translate(8 12)" />
        <rect x={104} y={188} width={246} height={146} rx={5} fill={M.paper} />
        <Word b={b} x={124} y={226} w={150} size={18} color={b.ink} anchor="start" />
        <Lines x={124} y={272} w={104} n={3} />
        <Mark b={b} cx={312} cy={222} size={32} color={b.ink} />
        <rect x={104} y={326} width={246} height={8} fill={b.ink} />
      </g>
    </g>
  );
}

export function Pad({ b, v }: ArtProps) {
  const title = v ?? 'Invoice';
  const medical = v === 'Rx';
  return (
    <g transform="rotate(-5 200 200)">
      <rect x={84} y={54} width={236} height={306} rx={4} fill={M.shadow} transform="translate(10 12)" />
      <rect x={92} y={60} width={236} height={306} rx={3} fill="#f3c9c4" />
      <rect x={86} y={55} width={236} height={306} rx={3} fill="#f6e7a9" />
      <rect x={80} y={50} width={236} height={306} rx={3} fill={M.paper} />
      <rect x={80} y={50} width={236} height={22} fill={b.ink} />
      <Mark b={b} cx={112} cy={100} size={30} color={b.ink} />
      <Word b={b} x={136} y={106} w={160} size={18} color={b.ink} anchor="start" />
      {medical ? (
        <>
          <text x={98} y={172} fontFamily="Fraunces, Georgia, serif" fontWeight={700} fontSize={44} fill={b.ink}>Rx</text>
          <Lines x={98} y={200} w={200} n={7} gap={19} h={1.5} />
        </>
      ) : (
        <>
          <text x={98} y={148} fontFamily="Inter, sans-serif" fontWeight={700} fontSize={13} fill={M.dark}>{title}</text>
          <text x={298} y={148} textAnchor="end" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={13} fill="#d6231c">No. 001</text>
          <g stroke={M.line} strokeWidth={1.5} fill="none">
            <rect x={98} y={162} width={200} height={156} />
            {[188, 214, 240, 266, 292].map((y) => <path key={y} d={`M98 ${y}h200`} />)}
            <path d="M126 162v156M232 162v156" />
          </g>
          <rect x={98} y={162} width={200} height={26} fill={b.ink} opacity={0.12} />
          <path d="M232 340h66" stroke={M.dark} strokeWidth={1.5} />
        </>
      )}
    </g>
  );
}

export function Letterhead({ b }: ArtProps) {
  return (
    <g>
      <g transform="rotate(7 220 200)">
        <rect x={128} y={44} width={214} height={302} fill={M.shadow} transform="translate(8 10)" />
        <rect x={128} y={44} width={214} height={302} fill={b.ink} />
        <Mark b={b} cx={235} cy={195} size={92} color={M.paper} />
      </g>
      <g transform="rotate(-5 180 210)">
        <rect x={70} y={56} width={214} height={302} fill={M.shadow} transform="translate(8 10)" />
        <rect x={70} y={56} width={214} height={302} fill={M.paper} />
        <Mark b={b} cx={102} cy={90} size={30} color={b.ink} />
        <Word b={b} x={125} y={96} w={140} size={17} color={b.ink} anchor="start" />
        <Lines x={90} y={134} w={70} n={2} />
        <Lines x={90} y={176} w={174} n={5} gap={13} />
        <Lines x={90} y={254} w={174} n={3} gap={13} />
        <rect x={70} y={344} width={214} height={14} fill={b.ink} />
      </g>
    </g>
  );
}

export function Envelope({ b }: ArtProps) {
  return (
    <g>
      <g transform="rotate(6 220 150)">
        <rect x={92} y={70} width={264} height={146} rx={3} fill={M.shadow} transform="translate(6 10)" />
        <rect x={92} y={70} width={264} height={146} rx={3} fill={M.shade} />
        <path d="M92 70h264l-120 84q-12 8-24 0z" fill={b.ink} />
        <Mark b={b} cx={224} cy={104} size={34} color={M.paper} />
      </g>
      <g transform="rotate(-4 200 260)">
        <rect x={48} y={186} width={280} height={150} rx={3} fill={M.shadow} transform="translate(6 10)" />
        <rect x={48} y={186} width={280} height={150} rx={3} fill={M.paper} />
        <Mark b={b} cx={78} cy={216} size={28} color={b.ink} />
        <Word b={b} x={98} y={222} w={140} size={16} color={b.ink} anchor="start" />
        <Lines x={190} y={272} w={104} n={3} />
        <rect x={48} y={326} width={280} height={10} fill={b.ink} />
      </g>
    </g>
  );
}

export function IdCard({ b }: ArtProps) {
  return (
    <g>
      <path d="M150 0 188 118M250 0 212 118" stroke={b.ink} strokeWidth={17} />
      <rect x={188} y={108} width={24} height={32} rx={4} fill={M.metal} />
      <rect x={112} y={134} width={176} height={238} rx={12} fill={M.shadow} transform="translate(8 10)" />
      <rect x={112} y={134} width={176} height={238} rx={12} fill={M.paper} />
      <path d="M112 146a12 12 0 0 1 12-12h152a12 12 0 0 1 12 12v44H112z" fill={b.ink} />
      <rect x={182} y={142} width={36} height={7} rx={3.5} fill={M.dark} opacity={0.5} />
      <Word b={b} x={200} y={176} w={146} size={17} color={M.paper} />
      <circle cx={200} cy={240} r={36} fill={M.shade} />
      <circle cx={200} cy={230} r={13} fill={M.line} />
      <path d="M176 264a24 24 0 0 1 48 0 36 36 0 0 1-48 0z" fill={M.line} />
      <rect x={150} y={290} width={100} height={8} rx={4} fill={M.dark} />
      <rect x={166} y={306} width={68} height={5} rx={2.5} fill={M.line} />
      <g fill={M.dark}>
        {[0, 6, 10, 18, 24, 28, 36, 44, 48, 56, 62, 70, 76].map((x, i) => <rect key={x} x={160 + x} y={328} width={i % 3 ? 2 : 4} height={24} />)}
      </g>
    </g>
  );
}

export function Folder({ b }: ArtProps) {
  return (
    <g transform="rotate(-6 200 200)">
      <rect x={82} y={52} width={236} height={302} rx={6} fill={M.shadow} transform="translate(10 12)" />
      <path d="M88 60h130l14 18h92v278H88z" fill={b.ink} opacity={0.75} />
      <rect x={100} y={74} width={214} height={272} fill={M.paper} />
      <rect x={76} y={92} width={240} height={264} rx={6} fill={b.ink} />
      <Stack b={b} cx={196} y={150} w={186} mark={66} size={24} color={M.paper} />
      <path d="M76 322h240" stroke={M.paper} strokeOpacity={0.35} strokeWidth={1.5} />
    </g>
  );
}

export function Certificate({ b }: ArtProps) {
  return (
    <g transform="rotate(-3 200 200)">
      <rect x={40} y={82} width={320} height={232} fill={M.shadow} transform="translate(8 12)" />
      <rect x={40} y={82} width={320} height={232} fill={M.paper} />
      <rect x={52} y={94} width={296} height={208} fill="none" stroke={b.ink} strokeWidth={6} />
      <rect x={62} y={104} width={276} height={188} fill="none" stroke={M.amber} strokeWidth={1.5} />
      <Word b={b} x={200} y={134} w={200} size={14} color={b.ink} />
      <text x={200} y={174} textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight={700} fontSize={32} fill={M.dark}>Certificate</text>
      <text x={200} y={194} textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontStyle="italic" fontSize={14} fill={M.steel}>of achievement</text>
      <path d="M112 232h176" stroke={M.line} strokeWidth={1.5} />
      <Lines x={92} y={266} w={66} n={1} />
      <Lines x={242} y={266} w={66} n={1} />
      <path d="M188 262l-7 38 19-10 19 10-7-38z" fill={b.ink} />
      <circle cx={200} cy={256} r={21} fill={M.amber} />
      <Mark b={b} cx={200} cy={256} size={24} color={M.dark} />
    </g>
  );
}

export function Bib({ b }: ArtProps) {
  return (
    <g transform="rotate(4 200 200)">
      <rect x={58} y={88} width={284} height={220} rx={6} fill={M.shadow} transform="translate(8 12)" />
      <rect x={58} y={88} width={284} height={220} rx={6} fill={M.paper} />
      <path d="M58 94a6 6 0 0 1 6-6h272a6 6 0 0 1 6 6v52H58z" fill={b.ink} />
      <path d="M58 270h284v32a6 6 0 0 1-6 6H64a6 6 0 0 1-6-6z" fill={M.amber} />
      <Word b={b} x={200} y={126} w={220} size={24} color={M.paper} />
      <text x={200} y={244} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={98} letterSpacing="-0.04em" fill={M.dark}>2107</text>
      <text x={200} y={294} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={14} fill={M.dark}>Half marathon</text>
      {[[74, 104], [326, 104], [74, 292], [326, 292]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill={M.steel} />)}
    </g>
  );
}

export function Award({ b }: ArtProps) {
  return (
    <g>
      <ellipse cx={204} cy={360} rx={110} ry={12} fill={M.shadow} />
      <path d="M200 36 290 92 272 298H128L110 92z" fill={M.paper} opacity={0.92} />
      <path d="M200 36 290 92 272 298 244 278 256 108 200 72z" fill={b.ink} opacity={0.35} />
      <path d="M200 36 110 92 128 298 156 278 144 108 200 72z" fill={b.ink} opacity={0.14} />
      <Stack b={b} cx={200} y={118} w={100} mark={58} size={17} color={b.ink} />
      <Lines x={170} y={222} w={60} n={3} gap={11} />
      <rect x={112} y={298} width={176} height={30} fill={b.ink} />
      <rect x={96} y={326} width={208} height={32} fill={M.dark} />
    </g>
  );
}

export function Flyer({ b }: ArtProps) {
  return (
    <g>
      {[14, 5].map((r) => (
        <g key={r} transform={`rotate(${r} 180 360)`}>
          <rect x={100} y={62} width={198} height={280} fill={M.shadow} transform="translate(5 7)" />
          <rect x={100} y={62} width={198} height={280} fill={r === 14 ? M.amber : M.shade} />
        </g>
      ))}
      <g transform="rotate(-5 180 360)">
        <rect x={100} y={62} width={198} height={280} fill={M.shadow} transform="translate(5 7)" />
        <rect x={100} y={62} width={198} height={280} fill={M.paper} />
        <rect x={100} y={62} width={198} height={150} fill={b.ink} />
        <Mark b={b} cx={199} cy={116} size={56} color={M.paper} />
        <Word b={b} x={199} y={184} w={166} size={24} color={M.paper} />
        <text x={118} y={246} fontFamily="Fraunces, Georgia, serif" fontWeight={700} fontSize={23} fill={M.dark}>Now open</text>
        <Lines x={118} y={262} w={160} n={3} gap={11} />
        <rect x={118} y={306} width={78} height={20} rx={10} fill={b.ink} />
      </g>
    </g>
  );
}

export function Brochure({ b }: ArtProps) {
  return (
    <g>
      <path d="M44 318 156 344 256 318 364 344 356 356 256 332 156 358 40 330z" fill={M.shadow} />
      <path d="M44 86 150 112v232L44 318z" fill={b.ink} />
      <path d="M150 112 256 86v232l-106 26z" fill={M.shade} />
      <path d="M256 86 362 112v232l-106-26z" fill={M.paper} />
      <g transform="matrix(1 .245 0 1 0 -24)">
        <Stack b={b} cx={97} y={164} w={88} mark={48} size={16} color={M.paper} />
      </g>
      <g transform="matrix(1 -.245 0 1 0 64)">
        <rect x={164} y={92} width={78} height={76} fill={b.ink} opacity={0.3} />
        <Lines x={164} y={186} w={78} n={7} gap={12} />
      </g>
      <g transform="matrix(1 .245 0 1 0 -76)">
        <text x={272} y={128} fontFamily="Fraunces, Georgia, serif" fontWeight={700} fontSize={16} fill={M.dark}>Our work</text>
        <Lines x={272} y={142} w={76} n={5} gap={12} />
        <Arcs x={260} y={318} w={100} color={b.ink} />
      </g>
    </g>
  );
}

export function Menu({ b }: ArtProps) {
  return (
    <g transform="rotate(-4 200 200)">
      <rect x={106} y={38} width={196} height={324} rx={4} fill={M.shadow} transform="translate(10 12)" />
      <rect x={106} y={38} width={196} height={324} rx={4} fill={M.paper} />
      <rect x={106} y={38} width={196} height={82} fill={b.ink} />
      <Word b={b} x={204} y={78} w={166} size={22} color={M.paper} serif />
      <text x={204} y={100} textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontStyle="italic" fontSize={14} fill={M.paper}>Menu</text>
      {['Starters', 'Mains', 'Sweets'].map((t, s) => (
        <g key={t} transform={`translate(0 ${s * 76})`}>
          <text x={122} y={148} fontFamily="Fraunces, Georgia, serif" fontWeight={700} fontSize={15} fill={b.ink}>{t}</text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={122} y={159 + i * 15} width={[92, 74, 104][i]} height={3.5} rx={1.7} fill={M.steel} />
              <rect x={266} y={159 + i * 15} width={20} height={3.5} rx={1.7} fill={b.ink} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

export function TentCard({ b }: ArtProps) {
  return (
    <g>
      <path d="M70 322 304 322 366 298 340 342 90 346z" fill={M.shadow} />
      <path d="M270 88 354 300 300 322 236 96z" fill={M.shade} />
      <path d="M110 96h142l48 226H62z" fill={M.paper} />
      <path d="M110 96h142l8 38H102z" fill={b.ink} />
      <Mark b={b} cx={181} cy={182} size={58} color={b.ink} />
      <Word b={b} x={181} y={246} w={186} size={26} color={M.dark} serif />
      <Lines x={126} y={266} w={110} n={2} />
    </g>
  );
}

export function Dangler({ b }: ArtProps) {
  return (
    <g>
      <path d="M130 0v98M272 0v170" stroke={M.paper} strokeWidth={2} />
      <circle cx={136} cy={178} r={84} fill={M.shadow} />
      <circle cx={130} cy={170} r={84} fill={b.ink} />
      <circle cx={130} cy={170} r={75} fill="none" stroke={M.paper} strokeWidth={1.5} strokeDasharray="4 5" />
      <Stack b={b} cx={130} y={122} w={122} mark={48} size={19} color={M.paper} />
      <path d="M278 176 352 252 278 328 204 252z" fill={M.shadow} />
      <path d="M272 168 346 244 272 320 198 244z" fill={M.paper} />
      <text x={272} y={242} textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight={700} fontSize={27} fill={b.ink}>New</text>
      <text x={272} y={262} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={13} fill={M.dark}>in store</text>
      <circle cx={130} cy={98} r={4} fill={M.paper} /><circle cx={272} cy={182} r={4} fill={b.ink} />
    </g>
  );
}

export function Wobbler({ b }: ArtProps) {
  return (
    <g>
      <rect x={0} y={318} width={400} height={18} fill={M.paper} />
      <rect x={0} y={336} width={400} height={28} fill={M.shade} />
      <path d="M96 340q110 10 118-110" stroke="#fff" strokeOpacity={0.75} strokeWidth={13} fill="none" />
      <rect x={74} y={332} width={40} height={20} rx={2} fill={M.paper} />
      <circle cx={230} cy={154} r={106} fill={M.shadow} />
      <circle cx={222} cy={146} r={106} fill={b.ink} />
      <circle cx={222} cy={146} r={92} fill={M.paper} />
      <Stack b={b} cx={222} y={90} w={146} mark={62} size={22} color={b.ink} />
      <text x={222} y={208} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={13} fill={M.dark}>Try me today</text>
    </g>
  );
}

export function Poster({ b, v }: ArtProps) {
  const framed = v === 'frame';
  const science = v === 'science';
  const notice = v === 'notice';
  return (
    <g>
      <rect x={92} y={34} width={226} height={330} fill={M.shadow} transform="translate(10 12)" />
      {framed && <rect x={80} y={24} width={240} height={346} rx={3} fill={M.metal} />}
      <rect x={90} y={34} width={220} height={326} fill={M.paper} />
      {science ? (
        <>
          <rect x={90} y={34} width={220} height={52} fill={b.ink} />
          <Word b={b} x={200} y={66} w={186} size={19} color={M.paper} />
          <Lines x={104} y={104} w={88} n={7} gap={11} />
          <Lines x={208} y={104} w={88} n={4} gap={11} />
          <g fill={b.ink}>{[34, 52, 70, 44].map((h, i) => <rect key={i} x={212 + i * 21} y={246 - h} width={14} height={h} />)}</g>
          <circle cx={146} cy={232} r={34} fill={M.amber} />
          <path d="M146 232v-34a34 34 0 0 1 30 50z" fill={b.ink} />
          <Lines x={104} y={286} w={88} n={5} gap={11} />
          <Lines x={208} y={264} w={88} n={7} gap={11} />
        </>
      ) : notice ? (
        <>
          <rect x={90} y={34} width={220} height={74} fill={b.ink} />
          <text x={200} y={82} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={27} fill={M.paper}>Please wait</text>
          <g fill={b.ink}>
            <circle cx={148} cy={158} r={17} /><path d="M126 184h44v84h-44z" />
            <circle cx={252} cy={158} r={17} /><path d="M230 184h44v84h-44z" />
          </g>
          <path d="M178 224h44M186 216l-8 8 8 8M214 216l8 8-8 8" stroke={M.dark} strokeWidth={3} fill="none" />
          <text x={200} y={304} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={17} fill={M.dark}>Keep a safe distance</text>
          <Word b={b} x={200} y={340} w={170} size={14} color={b.ink} />
        </>
      ) : (
        <>
          <Mark b={b} cx={122} cy={68} size={32} color={b.ink} />
          <text fontFamily="Inter, sans-serif" fontWeight={800} fontSize={35} letterSpacing="-0.03em" fill={M.dark}>
            <tspan x={106} y={130}>Brands</tspan><tspan x={106} y={166}>that build</tspan><tspan x={106} y={202} fill={b.ink}>presence.</tspan>
          </text>
          <Word b={b} x={106} y={230} w={180} size={14} color={M.steel} anchor="start" />
          <Arcs x={90} y={360} w={220} color={b.ink} />
        </>
      )}
      {framed && <path d="M80 24h240l-10 10H90z" fill="#fff" opacity={0.4} />}
    </g>
  );
}

export function Stickers({ b }: ArtProps) {
  return (
    <g>
      <g transform="rotate(-5 200 200)">
        <rect x={56} y={52} width={280} height={296} rx={4} fill={M.shadow} transform="translate(8 12)" />
        <rect x={56} y={52} width={280} height={296} rx={4} fill={M.shade} />
        <circle cx={126} cy={122} r={50} fill={b.ink} />
        <Mark b={b} cx={126} cy={122} size={56} color={M.paper} />
        <rect x={192} y={76} width={126} height={92} rx={14} fill={M.paper} />
        <Word b={b} x={255} y={128} w={106} size={18} color={b.ink} />
        <rect x={76} y={194} width={242} height={58} rx={29} fill={b.ink} />
        <Word b={b} x={197} y={231} w={200} size={24} color={M.paper} />
        <circle cx={118} cy={300} r={34} fill={M.amber} /><Mark b={b} cx={118} cy={300} size={36} color={M.dark} />
        <rect x={170} y={270} width={74} height={60} rx={10} fill={M.paper} /><Mark b={b} cx={207} cy={300} size={40} color={b.ink} />
      </g>
      <path d="M262 268q50-14 78 12l-10 62q-30-22-76-12z" fill={M.shadow} />
      <path d="M258 260q50-14 78 12l-10 62q-30-22-76-12z" fill={b.ink} />
      <path d="M336 272l-10 62q-14-10-30-13 26-14 40-49z" fill={M.paper} />
    </g>
  );
}
