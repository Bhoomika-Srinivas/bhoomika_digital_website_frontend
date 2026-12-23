import { useEffect, useRef, useState } from 'react';

interface InMotionVideoProps {
  src: string;
  poster: string;
  className?: string;
}

/**
 * Muted, looping background video that only loads and plays while it is on
 * screen. Visitors who ask for reduced motion, or who have data saver on,
 * see the still poster instead.
 */
export default function InMotionVideo({ src, poster, className }: InMotionVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [stillOnly, setStillOnly] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData === true;
    if (reduced || saveData) {
      setStillOnly(true);
      return;
    }

    const video = ref.current;
    if (!video || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* autoplay blocked: the poster stays on screen */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  if (stillOnly) {
    return <img src={poster} alt="" aria-hidden="true" className={className} loading="lazy" decoding="async" />;
  }

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
