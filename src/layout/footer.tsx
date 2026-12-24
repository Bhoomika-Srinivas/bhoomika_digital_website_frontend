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

      {/* ── Big call to action ── */}
      {showCta && <div className="relative max-w-[1280px] mx-auto px-5 md:px-16 pt-10 md:pt-20 pb-8 md:pb-14">
        <div className="relative">
          <Eyebrow>Have something to print?</Eyebrow>
          <h2 className="font-display mt-4 md:mt-6 text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(23px, 3.8vw, 56px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={["Let's make it", '[impossible] to miss.']} accent="#B23A6E" />
          </h2>
          <div className="mt-6 md:mt-10 flex flex-wrap gap-2.5 md:gap-3">
            <a href={whatsappLink("Hi, I'd like a quote for a print job.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <Link to="/contact" className="btn btn-ghost">
              Send an enquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>}

      <div className={`relative max-w-[1280px] mx-auto px-5 md:px-16 pb-6 md:pb-12 ${showCta ? '' : 'pt-10 md:pt-16'}`}>
        <div className={`grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-x-6 gap-y-6 md:gap-y-10 ${showCta ? 'pt-8 md:pt-14 border-t border-[#0D0C14]/10' : ''}`}>

          {/* ── Brand + contact ── */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-3 md:mb-5">
              <span className="grid place-items-center w-9 h-9 md:w-10 md:h-10 bg-white overflow-hidden" style={{ boxShadow: 'inset 0 0 0 1px #E0DBD1' }}>
                <img src="/logo.jpg" alt="" className="w-8 h-8 object-contain" />
              </span>
              <span className="font-display text-[16px] tracking-[0.02em]" style={{ fontWeight: 700 }}>{BUSINESS.name}</span>
            </Link>
            <p className="hidden md:block text-[14px] leading-relaxed text-[#5E5B6E] max-w-xs mb-6">
              Printing, signage and brand-building for businesses, from a single visiting card to a full shopfront.
            </p>
            <ul className="space-y-2 md:space-y-3 text-[13px] md:text-[14px] text-[#3D3A4C]">
              <li>
                <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 hover:text-[#0D0C14] transition-colors">
                  <Phone size={15} style={{ color: '#5FA9C4' }} /> {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailtoLink()} className="inline-flex items-center gap-2.5 hover:text-[#0D0C14] transition-colors break-all">
                  <Mail size={15} style={{ color: '#B23A6E' }} /> {BUSINESS.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin size={15} style={{ color: '#D8B85C' }} /> {BUSINESS.city}, {BUSINESS.region}
              </li>
            </ul>
          </div>

          {/* ── Link columns ── */}
          {FOOTER_COLS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.16em] text-[#6B6880] mb-2.5 md:mb-5">{col.heading}</h4>
              <ul className="space-y-1.5 md:space-y-3">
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

        {/* ── Bottom bar ── */}
        <div className="flex flex-row justify-between items-center pt-5 md:pt-8 mt-8 md:mt-14 border-t border-[#0D0C14]/10 gap-4">
          <p className="text-[12px] md:text-[13px] text-[#6B6880]">
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex gap-3">
            {[
              { href: whatsappLink(), label: 'WhatsApp', Icon: MessageCircle, ext: true },
              { href: PHONE_HREF, label: 'Call us', Icon: Phone },
              { href: mailtoLink(), label: 'Email', Icon: Mail },
            ].map(({ href, label, Icon, ext }) => (
              <a key={label} href={href} aria-label={label}
                {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="grid place-items-center w-9 h-9 md:w-10 md:h-10 text-[#3D3A4C] hover:text-white hover:bg-[#B23A6E] transition-colors duration-300"
                style={{ border: '1px solid rgba(13,12,20,0.14)' }}>
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
