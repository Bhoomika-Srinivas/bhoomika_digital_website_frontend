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
  <section id="journeys" className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 py-10 md:py-14 scroll-mt-24">
    <h2 className="font-display mb-4 md:mb-6 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(22px, 2.6vw, 40px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
      <WordReveal inView lines={['Choose your', '[path.]']} accent="#0D0C14" />
    </h2>
    <Stagger className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5 md:gap-3">
      {JOURNEYS.map((j) => {
        const Icon = j.icon;
        return (
          <StaggerItem key={j.title}>
            <Link to={j.to} className="group relative block aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-[#2E3347] text-white">
              <img src={j.pic} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]" />
              <span className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-90" style={{ background: 'linear-gradient(0deg, rgba(13,12,20,0.92) 0%, rgba(13,12,20,0.45) 45%, rgba(13,12,20,0.1) 75%)' }} />
              <span className="absolute left-2.5 top-2.5 grid place-items-center w-8 h-8 bg-white/15 backdrop-blur-md"><Icon size={15} /></span>
              <span className="absolute left-3 right-3 bottom-3 md:left-4 md:right-4 md:bottom-4">
                <span className="block h-[2px] w-6 bg-white/80 transition-[width] duration-500 group-hover:w-16" />
                <span className="block mt-2 font-display text-[15px] md:text-[18px] leading-tight" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>{j.title}</span>
                <span className="block mt-1 text-[11.5px] md:text-[12.5px] leading-snug text-white/70">{j.items.slice(0, 3).join(' · ')}</span>
              </span>
            </Link>
          </StaggerItem>
        );
      })}
    </Stagger>
  </section>
  );
}
