import { Link, useLocation } from 'react-router-dom';
import { Mail, MessageCircle, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Eyebrow, WordReveal } from '@/components/motion/motion';
import { BUSINESS, PHONE_HREF, mailtoLink, whatsappLink } from '@/config/business';

const FOOTER_COLS = [
  {
    heading: 'Products',
    links: [
      { label: 'Business Stationery',   to: '/category/business-stationery' },
      { label: 'Marketing & Promotion', to: '/category/marketing-promotional' },
      { label: 'Certificates & Awards', to: '/category/certificates-awards' },
      { label: 'All Products',          to: '/products' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Corporate Branding',  to: '/category/corporate-branding' },
      { label: 'Events & Exhibitions', to: '/category/exhibition-event' },
      { label: 'Signage & Glow Boards', to: '/category/signage-glow' },
      { label: 'Apparel & Merchandise', to: '/category/apparel-accessories' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Our Story',       to: '/about' },
      { label: 'Portfolio',       to: '/solutions' },
      { label: 'Request a Quote', to: '/contact' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  // The contact page already is the call to action, so skip the big one there
  const showCta = useLocation().pathname !== '/contact';

  return (
    <footer className="relative overflow-hidden text-[#0D0C14]" style={{ background: '#ECE8E0', borderTop: '1px solid #E0DBD1' }}>
      <div className="foot-blob foot-blob-a" aria-hidden="true" />
      <div className="foot-blob foot-blob-b" aria-hidden="true" />

      {/* ── Call to action with the ways to reach us ── */}
      {showCta && <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-10 md:pt-14">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-12 items-end">
          <div>
            <Eyebrow>Have something to print?</Eyebrow>
            <h2 className="font-display mt-4 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(24px, 3.4vw, 52px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              <WordReveal inView lines={["Let's make it", '[impossible] to miss.']} accent="#8E4A6A" />
            </h2>
            <div className="mt-5 md:mt-7 flex flex-wrap gap-2.5">
              <a href={whatsappLink("Hi, I'd like a quote for a print job.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
              <Link to="/contact" className="btn btn-ghost">
                Send an enquiry <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="grid sm:grid-cols-[1fr_1.4fr_1fr] gap-2.5 md:gap-3">
            {[
              { href: PHONE_HREF, label: 'Call', value: BUSINESS.phoneDisplay, Icon: Phone, tone: '#3A7F8C' },
              { href: mailtoLink(), label: 'Email', value: BUSINESS.email, Icon: Mail, tone: '#8E4A6A' },
              { href: undefined, label: 'Visit', value: `${BUSINESS.city}, ${BUSINESS.region}`, Icon: MapPin, tone: '#A07A2E' },
            ].map(({ href, label, value, Icon, tone }) => {
              const body = (
                <>
                  <span className="grid place-items-center w-9 h-9 shrink-0" style={{ background: `${tone}1F`, color: tone }}><Icon size={17} /></span>
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#6B6880]">{label}</span>
                    <span className="block mt-0.5 text-[12.5px] font-medium text-[#0D0C14] break-words leading-snug">{value}</span>
                  </span>
                </>
              );
              const cls = 'flex items-center gap-3 p-3 md:p-4 bg-white/80 backdrop-blur border border-[#E0DBD1] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-18px_rgba(13,12,20,0.4)]';
              return href
                ? <a key={label} href={href} className={cls}>{body}</a>
                : <div key={label} className={cls}>{body}</div>;
            })}
          </div>
        </div>
      </div>}

      <div className={`relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 ${showCta ? 'pt-8 md:pt-12' : 'pt-10 md:pt-14'}`}>
        <div className={`grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-x-6 gap-y-6 md:gap-y-8 ${showCta ? 'pt-8 md:pt-10 border-t border-[#0D0C14]/10' : ''}`}>
          {/* ── Brand ── */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-3">
              <span className="grid place-items-center w-9 h-9 md:w-10 md:h-10 bg-white overflow-hidden" style={{ boxShadow: 'inset 0 0 0 1px #E0DBD1' }}>
                <img src="/logo.jpg" alt="" className="w-8 h-8 object-contain" />
              </span>
              <span className="font-display text-[16px] tracking-[0.02em]" style={{ fontWeight: 700 }}>{BUSINESS.name}</span>
            </Link>
            <p className="text-[13px] md:text-[14px] leading-relaxed text-[#5E5B6E] max-w-xs">
              Printing, signage and brand-building for businesses, from a single visiting card to a full shopfront.
            </p>
          </div>

          {/* ── Link columns ── */}
          {FOOTER_COLS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.16em] text-[#6B6880] mb-2.5 md:mb-4">{col.heading}</h4>
              <ul className="space-y-1.5 md:space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-[13px] md:text-[14px] text-[#3D3A4C] hover:text-[#0D0C14] inline-block transition-[color,transform] duration-300 hover:translate-x-1">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Big outlined name that slides slowly across ── */}
      <div className="relative mt-6 md:mt-8 overflow-hidden select-none" aria-hidden="true">
        <div className="marquee">
          <div className="marquee-track" style={{ ['--marquee-speed' as string]: '70s' }}>
            {[0, 1].map((k) => (
              <span key={k} className="foot-word font-display whitespace-nowrap pr-[0.4em]" style={{ fontWeight: 800, fontSize: 'clamp(64px, 13vw, 220px)', lineHeight: 0.95, letterSpacing: '-0.05em' }}>
                Bhoomika Digital · Print · Brand · Stand out ·
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pb-5 md:pb-6">
        <div className="flex flex-row justify-between items-center pt-4 md:pt-5 border-t border-[#0D0C14]/10 gap-4">
          <p className="text-[12px] md:text-[13px] text-[#6B6880]">
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex gap-2">
            {[
              { href: whatsappLink(), label: 'WhatsApp', Icon: MessageCircle, ext: true },
              { href: PHONE_HREF, label: 'Call us', Icon: Phone },
              { href: mailtoLink(), label: 'Email', Icon: Mail },
            ].map(({ href, label, Icon, ext }) => (
              <a key={label} href={href} aria-label={label}
                {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="grid place-items-center w-9 h-9 text-[#3D3A4C] bg-white/60 hover:text-white hover:bg-[#0D0C14] transition-colors duration-300"
                style={{ border: '1px solid rgba(13,12,20,0.12)' }}>
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
