import { Link } from 'react-router-dom';
import { Rocket, Building2, Store, Megaphone, Tent, Boxes } from 'lucide-react';
import { Stagger, StaggerItem, WordReveal } from '@/components/motion/motion';

// "Choose your path": photo tiles that start from what the visitor wants to do.

const JOURNEYS = [
  { icon: Rocket,    color: '#2E3347', title: 'Launch my brand',     subtitle: 'First impressions, perfected.',      pic: '/business-stationery-cover.webp', items: ['Business cards', 'Letterheads', 'Bill books', 'Shop boards'],           to: '/category/business-stationery' },
  { icon: Building2, color: '#2E3347', title: 'Brand my office',     subtitle: 'Your space speaks volumes.',         pic: '/photos/36894415-wide.webp',      items: ['Glass films', 'Acrylic boards', 'Wall graphics', 'Reception signage'], to: '/category/corporate-branding' },
  { icon: Store,     color: '#2E3347', title: 'Brand my store',      subtitle: 'Stop traffic. Start conversations.', pic: '/photos/32540338-wide.webp',      items: ['Glow boards', 'Retail graphics', 'Vinyl stickers', 'Window branding'], to: '/category/signage-glow' },
  { icon: Megaphone, color: '#2E3347', title: 'Run a campaign',      subtitle: 'Print that moves people.',           pic: '/photos/8527652-wide.webp',       items: ['Flyers', 'Brochures', 'Posters', 'Standees'],                          to: '/category/marketing-promotional' },
  { icon: Tent,      color: '#2E3347', title: 'Exhibit at an event', subtitle: 'Own the room.',                      pic: '/photos/40987442-wide.webp',      items: ['Backdrops', 'Canopies', 'Flags', 'Registration kits'],                 to: '/category/exhibition-event' },
  { icon: Boxes,     color: '#2E3347', title: 'Order in bulk',       subtitle: 'Scale across locations.',            pic: '/photos/4440572-wide.webp',       items: ['Bulk orders', 'Multi-location rollouts', 'One point of contact'],      to: '/contact' },
];

export function ChooseYourPath() {
  return (
  <section id="journeys" className="path-stage relative overflow-hidden scroll-mt-24">
    {/* Soft light colours drifting slowly behind the tiles */}
    <div className="path-blob path-blob-a" aria-hidden="true" />
    <div className="path-blob path-blob-b" aria-hidden="true" />
    <div className="path-blob path-blob-c" aria-hidden="true" />
    <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-8 md:py-10">
      <h2 className="font-display mb-4 md:mb-6 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
        <WordReveal inView lines={['Choose your', '[path.]']} accent="#0D0C14" />
      </h2>
      <Stagger className="grid grid-cols-3 md:grid-cols-6 gap-2.5 md:gap-4 max-w-[1100px]">
        {JOURNEYS.map((j, i) => {
          const Icon = j.icon;
          return (
            <StaggerItem key={j.title}>
              {/* Each tile bobs gently on its own beat */}
              <span className="step-float" style={{ animationDelay: `${i * -0.7}s`, animationDuration: `${4 + (i % 3) * 0.6}s` }}>
                <Link to={j.to} className="group block bg-white border border-[#E4E1DA] shadow-[0_16px_30px_-20px_rgba(13,12,20,0.35)] transition-shadow duration-500 hover:shadow-[0_22px_40px_-20px_rgba(13,12,20,0.45)]">
                  <span className="relative block aspect-square overflow-hidden bg-[#E4E1DA]">
                    <img src={j.pic} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]" />
                    <span className="absolute left-1.5 top-1.5 grid place-items-center w-6 h-6 md:w-7 md:h-7 bg-white/85 text-[#0D0C14]"><Icon size={13} /></span>
                  </span>
                  <span className="block px-2 py-2 md:px-2.5 md:py-2.5">
                    <span className="block font-display text-[11.5px] md:text-[13.5px] leading-tight text-[#0D0C14]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{j.title}</span>
                    <span className="hidden md:block mt-0.5 text-[11px] leading-snug text-[#6B6880] truncate">{j.items.slice(0, 2).join(' · ')}</span>
                  </span>
                </Link>
              </span>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  </section>
  );
}
