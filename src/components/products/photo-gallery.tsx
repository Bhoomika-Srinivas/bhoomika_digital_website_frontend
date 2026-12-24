import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Product pictures. Phones swipe sideways (with dots underneath); larger
 * screens get arrows and a row of thumbnails.
 */
export function PhotoGallery({ photos, alt, bg }: { photos: string[]; alt: string; bg: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = photos.length > 1;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + photos.length) % photos.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
    setIndex(next);
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) setIndex(i);
  };

  return (
    <div>
      <div className="relative group" style={{ background: bg }}>
        <div
          ref={track}
          onScroll={onScroll}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar aspect-[4/3] lg:aspect-square"
          aria-label={`${alt} pictures`}
        >
          {photos.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={i === 0 ? alt : `${alt}, picture ${i + 1}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              draggable={false}
              className="w-full h-full flex-none object-cover snap-center"
            />
          ))}
        </div>

        {many && (
          <>
            <button
              type="button" onClick={() => go(index - 1)} aria-label="Previous picture"
              className="hidden md:grid place-items-center absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur text-[#0D0C14] opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button" onClick={() => go(index + 1)} aria-label="Next picture"
              className="hidden md:grid place-items-center absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur text-[#0D0C14] opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
            <span className="absolute right-3 bottom-3 px-2 py-0.5 text-[11px] font-medium bg-[#0D0C14]/60 text-white">
              {index + 1} / {photos.length}
            </span>
          </>
        )}
      </div>

      {many && (
        <>
          {/* Phone: dots */}
          <div className="md:hidden mt-2.5 flex justify-center gap-1.5">
            {photos.map((src, i) => (
              <button
                key={src} type="button" onClick={() => go(i)} aria-label={`Picture ${i + 1}`}
                className="h-1.5 transition-all"
                style={{ width: i === index ? 18 : 6, background: i === index ? '#0D0C14' : '#CFCAC0' }}
              />
            ))}
          </div>
          {/* Larger screens: thumbnails */}
          <div className="hidden md:grid grid-cols-4 gap-2 mt-2">
            {photos.map((src, i) => (
              <button
                key={src} type="button" onClick={() => go(i)} aria-label={`Show picture ${i + 1}`}
                className="aspect-square overflow-hidden border-2 transition-colors"
                style={{ borderColor: i === index ? '#0D0C14' : 'transparent' }}
              >
                <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
