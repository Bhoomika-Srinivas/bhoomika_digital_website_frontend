import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone, MapPin } from 'lucide-react';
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

  return (
    <footer className="bg-surface-container-lowest border-t border-soft-separator pt-16 md:pt-24 pb-24 md:pb-12">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">

        <div className="grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-x-6 gap-y-10 mb-16 md:mb-20">

          {/* ── Brand + contact ─────────────────────── */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <img src="/logo.jpg" alt="" className="h-10 w-auto" />
              <span className="font-label-caps text-[15px] font-extrabold tracking-[0.08em] uppercase text-on-surface">
                {BUSINESS.name}
              </span>
            </Link>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs mb-6">
              Printing, signage and brand-building for businesses, from a single visiting card to a full shopfront.
            </p>
            <ul className="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 hover:text-primary transition-colors">
                  <Phone size={15} className="text-primary" /> {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailtoLink()} className="inline-flex items-center gap-2.5 hover:text-primary transition-colors">
                  <Mail size={15} className="text-primary" /> {BUSINESS.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin size={15} className="text-primary" /> {BUSINESS.city}, {BUSINESS.region}
              </li>
            </ul>
          </div>

          {/* ── Link columns ─────────────────────────── */}
          {FOOTER_COLS.map((col) => (
            <div key={col.heading}>
              <h4 className="font-button text-button text-primary mb-5">{col.heading}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ───────────────────────────── */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-soft-separator gap-4">
          <p className="font-body-sm text-body-sm text-on-surface-variant opacity-70 text-center md:text-left">
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-primary transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
            <a href={PHONE_HREF} className="text-on-surface-variant hover:text-primary transition-colors" aria-label="Call us">
              <Phone size={20} />
            </a>
            <a href={mailtoLink()} className="text-on-surface-variant hover:text-primary transition-colors" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
