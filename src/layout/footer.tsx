import { Link } from 'react-router-dom';
import { BrandMark } from '@/components/brand/brand-mark';
import { SITE, whatsappLink } from '@/config/site';
import { CATEGORIES } from '@/shared/data/categories';

const LINK = 'inline-flex min-h-11 items-center text-[16px] text-white/85 underline-offset-4 hover:text-white hover:underline md:min-h-9';

export default function Footer() {
  return (
    <footer className="bg-[#2a1710] pb-24 text-white md:pb-10">
      <div className="wrap pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1.6fr_0.8fr]">
          <div>
            <BrandMark className="h-16 text-accent" />
            <p className="mt-5 max-w-[30ch] text-[17px] leading-relaxed text-white/85">Printing, signage and branding for businesses across India.</p>
            <div className="mt-5 flex flex-col items-start">
              {SITE.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className={LINK}>{p.label}</a>)}
              <a href={whatsappLink('Hi Bhoomika Digital, I would like to enquire about printing.')} target="_blank" rel="noopener noreferrer" className={LINK}>WhatsApp</a>
              {SITE.email && <a href={`mailto:${SITE.email}`} className={LINK}>{SITE.email}</a>}
            </div>
          </div>
          <nav aria-label="Product categories">
            <h2 className="text-[16px] font-semibold text-accent">Products</h2>
            <ul className="mt-2 sm:columns-2">
              {CATEGORIES.map((c) => <li key={c.slug}><Link to={`/category/${c.slug}`} className={LINK}>{c.name}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="text-[16px] font-semibold text-accent">Company</h2>
            <ul className="mt-2">
              <li><Link to="/solutions" className={LINK}>Solutions</Link></li>
              <li><Link to="/about" className={LINK}>About</Link></li>
              <li><Link to="/contact" className={LINK}>Contact</Link></li>
            </ul>
          </nav>
        </div>
        <p className="mt-14 border-t border-white/20 pt-6 text-[14px] text-white/75">
          © {new Date().getFullYear()} {SITE.name}. {SITE.hours}.
        </p>
      </div>
    </footer>
  );
}
