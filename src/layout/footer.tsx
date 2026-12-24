import { Link, useLocation } from 'react-router-dom';
import { Mail, MessageCircle, Phone, MapPin, ArrowRight } from 'lucide-react';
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

      {/* ── Small call to action with the ways to reach us ── */}
      {showCta && <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-7 md:pt-9">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-medium tracking-[0.16em] uppercase text-[#6B6880]">Have something to print?</p>
            <h2 className="font-display mt-1.5 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(18px, 1.8vw, 26px)', lineHeight: 1.05, letterSpacing: '-0.03em' }}>
              Let's make it <span className="font-accent" style={{ color: '#8E4A6A' }}>impossible</span> to miss.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={whatsappLink("Hi, I'd like a quote for a print job.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm" style={{ height: 36, fontSize: 12.5 }}>
              <MessageCircle size={14} /> Chat on WhatsApp
            </a>
            <Link to="/contact" className="btn btn-ghost btn-sm" style={{ height: 36, fontSize: 12.5 }}>
              Send an enquiry <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>}

      <div className={`relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 ${showCta ? 'pt-6 md:pt-8' : 'pt-7 md:pt-9'}`}>
        <div className={`grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-x-6 gap-y-5 ${showCta ? 'pt-6 md:pt-7 border-t border-[#0D0C14]/10' : ''}`}>
          {/* ── Brand and contact ── */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="grid place-items-center w-8 h-8 bg-white overflow-hidden" style={{ boxShadow: 'inset 0 0 0 1px #E0DBD1' }}>
                <img src="/logo.jpg" alt="" className="w-7 h-7 object-contain" />
              </span>
              <span className="font-display text-[14px] tracking-[0.02em]" style={{ fontWeight: 700 }}>{BUSINESS.name}</span>
            </Link>
            <ul className="mt-3 space-y-1.5 text-[12.5px] text-[#3D3A4C]">
              <li><a href={PHONE_HREF} className="inline-flex items-center gap-2 hover:text-[#0D0C14]"><Phone size={13} className="text-[#2E3347]" /> {BUSINESS.phoneDisplay}</a></li>
              <li><a href={mailtoLink()} className="inline-flex items-center gap-2 hover:text-[#0D0C14] break-all"><Mail size={13} className="text-[#2E3347]" /> {BUSINESS.email}</a></li>
              <li className="inline-flex items-center gap-2"><MapPin size={13} className="text-[#2E3347]" /> {BUSINESS.city}, {BUSINESS.region}</li>
            </ul>
          </div>

          {/* ── Link columns ── */}
          {FOOTER_COLS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#6B6880] mb-2">{col.heading}</h4>
              <ul className="space-y-1">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-[12.5px] text-[#3D3A4C] hover:text-[#0D0C14] inline-block transition-[color,transform] duration-300 hover:translate-x-0.5">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pb-4 md:pb-5 mt-6 md:mt-7">
        <div className="flex flex-row justify-between items-center pt-3.5 border-t border-[#0D0C14]/10 gap-4">
          <p className="text-[11.5px] text-[#6B6880]">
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
                className="grid place-items-center w-8 h-8 text-[#3D3A4C] bg-white/60 hover:text-white hover:bg-[#0D0C14] transition-colors duration-300"
                style={{ border: '1px solid rgba(13,12,20,0.12)' }}>
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
