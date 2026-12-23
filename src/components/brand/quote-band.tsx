import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { SITE, whatsappLink } from '@/config/site';
import { useBrand } from '@/store/brand-store';

/** Closing call to action shared by every page. */
export function QuoteBand({ title = 'Tell us what you need printed.' }: { title?: string }) {
  const name = useBrand((s) => s.name).trim();
  const message = name
    ? `Hi Bhoomika Digital, this is ${name}. I would like a quote for printing.`
    : 'Hi Bhoomika Digital, I would like a quote for printing.';

  return (
    <section className="bg-accent text-on-surface">
      <div className="wrap grid gap-10 py-20 md:grid-cols-[1.5fr_1fr] md:items-end md:py-28">
        <h2 className="display-xl">{title}</h2>
        <div className="flex flex-col gap-6">
          <p className="max-w-[42ch] text-[18px] leading-relaxed">
            Send the product, size and quantity. Our team will reply with a quotation made for your order.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-red">
              <MessageCircle size={18} aria-hidden /> Ask on WhatsApp
            </a>
            <Link to="/contact" className="btn btn-line">Contact details</Link>
          </div>
          <p className="text-[15px]">{SITE.hours}</p>
        </div>
      </div>
    </section>
  );
}
