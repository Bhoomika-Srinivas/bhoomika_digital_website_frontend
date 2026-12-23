import { Link, useLocation } from 'react-router-dom';
import { Mail, MessageCircle, Phone, MapPin, ArrowRight } from 'lucide-react';
import { CmykBar, Eyebrow, InkBlobs, WordReveal } from '@/components/motion/motion';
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
    <footer className="relative overflow-hidden text-white" style={{ background: '#0D0C14' }}>
      <CmykBar height={5} />
      <InkBlobs dim />

      {/* ── Big call to action ── */}
      {showCta && <div className="relative max-w-[1280px] mx-auto px-5 md:px-16 pt-20 md:pt-28 pb-14">
        <div className="relative">
          <Eyebrow dark>Have something to print?</Eyebrow>
          <h2 className="font-display mt-6 text-white" style={{ fontWeight: 900, fontSize: 'clamp(40px, 7vw, 104px)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <WordReveal inView lines={["Let's make it", '[impossible] to miss.']} accent="#00AEEF" />
          </h2>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={whatsappLink("Hi, I'd like a quote for a print job.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <Link to="/contact" className="btn btn-ghost-dark">
              Send an enquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>}

      <div className={`relative max-w-[1280px] mx-auto px-5 md:px-16 pb-28 md:pb-12 ${showCta ? '' : 'pt-16'}`}>
        <div className={`grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-x-6 gap-y-10 ${showCta ? 'pt-14 border-t border-white/10' : ''}`}>

          {/* ── Brand + contact ── */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-white overflow-hidden">
                <img src="/logo.jpg" alt="" className="w-8 h-8 object-contain" />
              </span>
              <span className="font-display text-[16px] tracking-[0.02em]" style={{ fontWeight: 800 }}>{BUSINESS.name}</span>
            </Link>
            <p className="text-[14px] leading-relaxed text-white/55 max-w-xs mb-6">
              Printing, signage and brand-building for businesses, from a single visiting card to a full shopfront.
            </p>
            <ul className="space-y-3 text-[14px] text-white/70">
              <li>
                <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                  <Phone size={15} style={{ color: '#00AEEF' }} /> {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailtoLink()} className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all">
                  <Mail size={15} style={{ color: '#EC008C' }} /> {BUSINESS.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin size={15} style={{ color: '#FFDE00' }} /> {BUSINESS.city}, {BUSINESS.region}
              </li>
            </ul>
          </div>

          {/* ── Link columns ── */}
          {FOOTER_COLS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-[12px] font-bold uppercase tracking-[0.16em] text-white/40 mb-5">{col.heading}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-[14px] text-white/75 hover:text-white inline-block transition-[color,transform] duration-300 hover:translate-x-1">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Giant wordmark ── */}
        <div className="mt-16 select-none" aria-hidden="true">
          <p className="font-display leading-[0.8] whitespace-nowrap"
            style={{
              fontWeight: 900, fontSize: 'clamp(40px, 11.5vw, 168px)', letterSpacing: '-0.05em',
              background: 'linear-gradient(90deg, #00AEEF, #2D24B5 35%, #EC008C 70%, #FFDE00)',
              WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', opacity: 0.9,
            }}>
            BHOOMIKA
          </p>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 mt-8 border-t border-white/10 gap-4">
          <p className="text-[13px] text-white/45 text-center md:text-left">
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
                className="grid place-items-center w-10 h-10 rounded-full text-white/70 hover:text-white hover:bg-[#EC008C] transition-colors duration-300"
                style={{ border: '1px solid rgba(255,255,255,0.14)' }}>
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
