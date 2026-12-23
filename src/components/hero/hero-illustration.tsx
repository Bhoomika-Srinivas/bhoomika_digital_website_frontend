import { useRef, useEffect } from 'react';
import gsap from 'gsap';

// ── Assets ────────────────────────────────────────────────────────────────────
const BUILDING_SRC = '/hero-building.webp';   // Image 1 — building, rolled banner
const BANNER_SRC   = '/hero-banner-full.webp'; // Image 2 — building + full banner open

// ── Banner clip region (% of container) ──────────────────────────────────────
// Goal: banner ≈ 72 % of container width, floating in front of the building.
// Building remains visible:  ~4 % on the left, ~24 % on the right,
//                            ~6 % at the top (sky + roller), ~8 % at the bottom.
//
//   Banner width  = 100 − leftPct − rightPct = 100 − 4 − 24 = 72 %  ✓
//   Building right strip = rightPct = 24 %  ✓
const CLIP = {
  topPct:    6,   // sky + roller visible above banner
  bottomPct: 8,   // building base visible below banner
  leftPct:   4,   // thin building sliver on far-left
  rightPct:  24,  // 24 % building strip on the right
};

interface Props {
  projectIndex?: number;
  /** @deprecated kept for API compat — no longer used */
  overlayMode?: boolean;
}

export default function HeroIllustration({ projectIndex: _p = 0 }: Props) {
  const bannerRevealRef = useRef<HTMLDivElement>(null);
  const swayLayerRef    = useRef<HTMLDivElement>(null);
  const ropeLeftRef     = useRef<SVGGElement>(null);
  const ropeRightRef    = useRef<SVGGElement>(null);
  const ropeLinesRef    = useRef<SVGGElement>(null);

  useEffect(() => {
    const bannerReveal = bannerRevealRef.current;
    const swayLayer    = swayLayerRef.current;
    if (!bannerReveal || !swayLayer) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop      = window.innerWidth >= 768;

    const { topPct, bottomPct, leftPct, rightPct } = CLIP;

    // clip-path inset: top right bottom left
    // Start — zero-height slit at banner top
    const clipStart = `inset(${topPct}% ${rightPct}% ${100 - topPct}% ${leftPct}%)`;
    // End   — full banner revealed
    const clipEnd   = `inset(${topPct}% ${rightPct}% ${bottomPct}% ${leftPct}%)`;

    if (prefersReduced) {
      bannerReveal.style.clipPath = clipEnd;
      return;
    }

    gsap.set(bannerReveal, { clipPath: clipStart, willChange: 'clip-path' });
    gsap.set(swayLayer,    { rotation: 0, transformOrigin: '50% 0%', willChange: 'transform' });

    const tl = gsap.timeline({ delay: isDesktop ? 0.7 : 0.3 });

    // ── Phase 1 (0 → 0.45 s): rope knots loosen ───────────────────────────
    if (ropeLeftRef.current && ropeRightRef.current) {
      tl.to([ropeLeftRef.current, ropeRightRef.current], {
        scale: 1.8, opacity: 0,
        duration: 0.45, ease: 'power2.in', stagger: 0.07,
      }, 0);
    }
    if (ropeLinesRef.current) {
      tl.to(ropeLinesRef.current, {
        y: '+=5', opacity: 0,
        duration: 0.5, ease: 'power1.in',
      }, 0.05);
    }

    // ── Phase 2 (0.35 → ~2.1 s): banner unrolls ───────────────────────────
    tl.to(bannerReveal, {
      clipPath: clipEnd,
      duration: isDesktop ? 1.75 : 1.2,
      ease: 'back.out(1.08)',
    }, 0.35);

    // ── Phase 3 (after open): gentle wind sway, infinite ──────────────────
    tl.to(swayLayer, {
      rotation:        0.55,
      transformOrigin: '50% 0%',
      duration:        4,
      ease:            'sine.inOut',
      yoyo:            true,
      repeat:          -1,
      repeatDelay:     0.4,
    }, '+=0.5');

    return () => { tl.kill(); };
  }, []);

  return (
    <div
      style={{
        position:     'relative',
        width:        '100%',
        // Portrait crop: tall enough to show roller at top + full banner
        aspectRatio:  '3 / 4',
        borderRadius: '18px',
        overflow:     'hidden',
        // Layered shadow for photorealistic depth
        boxShadow:    [
          '0 2px  4px rgba(0,0,0,0.08)',
          '0 8px 20px rgba(0,0,0,0.12)',
          '0 24px 48px rgba(0,0,0,0.18)',
          '0 48px 80px rgba(0,0,0,0.10)',
        ].join(', '),
        // Fallback while images load
        background: 'linear-gradient(160deg, #a8c4d8 0%, #c8dce8 50%, #e0ecf4 100%)',
      }}
      aria-hidden="true"
    >
      {/* ── Layer 1: static building photo ── */}
      <img loading="lazy"
        src={BUILDING_SRC}
        alt=""
        draggable={false}
        style={{
          position:       'absolute',
          inset:          0,
          width:          '100%',
          height:         '100%',
          objectFit:      'cover',
          objectPosition: 'center top',
          display:        'block',
          userSelect:     'none',
        }}
      />

      {/* ── Layer 2: banner reveal (clip-path animated by GSAP) ── */}
      <div
        ref={bannerRevealRef}
        style={{ position: 'absolute', inset: 0 }}
      >
        {/* Perspective tilt — gives the banner realistic depth matching the   */}
        {/* building's viewing angle. Static; GSAP sway is on the child div.   */}
        <div
          style={{
            position:        'absolute',
            inset:           0,
            transform:       'perspective(1400px) rotateY(-6deg) rotateX(1.5deg)',
            transformOrigin: '50% 0%',
          }}
        >
          {/* Sway layer — GSAP rotates this for wind-sway effect */}
          <div
            ref={swayLayerRef}
            style={{
              position:        'absolute',
              inset:           0,
              transformOrigin: '50% 0%',
            }}
          >
            <img loading="lazy"
              src={BANNER_SRC}
              alt="Bhoomika Digital — Brands That Build Presence"
              draggable={false}
              style={{
                width:          '100%',
                height:         '100%',
                objectFit:      'cover',
                objectPosition: 'center top',
                display:        'block',
                userSelect:     'none',
              }}
            />

            {/* Inner right-edge shadow on banner surface — reinforces the  */}
            {/* fabric's physical right edge receding into the building.     */}
            <div
              aria-hidden="true"
              style={{
                position:      'absolute',
                top:           0, bottom: 0,
                right:         `${CLIP.rightPct}%`,
                width:         '5%',
                background:    'linear-gradient(to left, rgba(0,0,0,0.22), transparent)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>

      </div>

      {/* ── Layer 2b: banner left-edge depth shadow (outside clip) ── */}
      {/* Appears on the exposed building strip on the left, darkening it  */}
      {/* slightly so the banner "lifts" in front of the building.         */}
      <div
        aria-hidden="true"
        style={{
          position:      'absolute',
          top:           `${CLIP.topPct}%`,
          left:          0,
          width:         `${CLIP.leftPct + 5}%`,
          bottom:        `${CLIP.bottomPct}%`,
          background:    'linear-gradient(to right, transparent, rgba(0,0,0,0.18))',
          pointerEvents: 'none',
        }}
      />

      {/* ── Layer 2c: banner right-edge CAST SHADOW onto building ── */}
      {/* Straddles the banner's right edge (at 100%−rightPct from left)  */}
      {/* and bleeds onto the exposed building glass behind it, giving the */}
      {/* impression the banner casts a real shadow onto the facade.       */}
      <div
        aria-hidden="true"
        style={{
          position:      'absolute',
          top:           `${CLIP.topPct}%`,
          /* start 6 % inside the banner, extend 12 % into the building */
          left:          `${100 - CLIP.rightPct - 6}%`,
          width:         '18%',
          bottom:        `${CLIP.bottomPct}%`,
          background:    'linear-gradient(to right, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0.14) 35%, rgba(0,0,0,0.04) 65%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Layer 3: rope / knot SVG overlay ── */}
      {/* viewBox: 100 × 133 matches the 3:4 container aspect ratio */}
      <svg
        viewBox="0 0 100 133"
        preserveAspectRatio="xMidYMid meet"
        style={{
          position:      'absolute',
          inset:         0,
          width:         '100%',
          height:        '100%',
          pointerEvents: 'none',
          overflow:      'visible',
        }}
      >
        {/* Left knot — hangs from left rope attachment on roller */}
        <g ref={ropeLeftRef} style={{ transformOrigin: '35px 8px' }}>
          <circle cx="35" cy="8" r="1.8"
            fill="none" stroke="rgba(155,115,55,0.90)" strokeWidth="0.7" />
          <path d="M33.2,6.3 C31.8,7.4 32.3,9.6 34,10 C35.7,10.4 37.2,9.1 36.8,7.5"
            fill="none" stroke="rgba(130,95,45,0.82)" strokeWidth="0.62" strokeLinecap="round" />
        </g>

        {/* Right knot — hangs from right rope attachment on roller */}
        <g ref={ropeRightRef} style={{ transformOrigin: '72px 8px' }}>
          <circle cx="72" cy="8" r="1.8"
            fill="none" stroke="rgba(155,115,55,0.90)" strokeWidth="0.7" />
          <path d="M70.2,6.3 C68.8,7.4 69.3,9.6 71,10 C72.7,10.4 74.2,9.1 73.8,7.5"
            fill="none" stroke="rgba(130,95,45,0.82)" strokeWidth="0.62" strokeLinecap="round" />
        </g>

        {/* Rope tail lines */}
        <g ref={ropeLinesRef}>
          <line x1="35" y1="9.8"  x2="34.5" y2="14"
            stroke="rgba(130,95,45,0.70)" strokeWidth="0.62" strokeLinecap="round" />
          <line x1="72" y1="9.8"  x2="71.5" y2="14"
            stroke="rgba(130,95,45,0.70)" strokeWidth="0.62" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
