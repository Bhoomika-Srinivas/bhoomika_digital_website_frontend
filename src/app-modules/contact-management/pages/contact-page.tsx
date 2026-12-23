import { useState } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE, whatsappLink } from '@/config/site';
import { CATEGORIES } from '@/shared/data/categories';
import { useBrand } from '@/store/brand-store';

const FIELD =
  'mt-2 w-full rounded-md border-[1.5px] border-on-surface/30 bg-white px-4 py-3 text-[17px] font-normal text-on-surface placeholder:text-on-surface-variant';

export default function ContactPage() {
  const brand = useBrand((s) => s.name);
  const [form, setForm] = useState({ name: '', company: brand, service: '', message: '' });

  const set = (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = ['Hi Bhoomika Digital, I would like a quote.\n', `Name: ${form.name.trim()}`];
    if (form.company.trim()) lines.push(`Business: ${form.company.trim()}`);
    if (form.service) lines.push(`Service: ${form.service}`);
    lines.push(`\n${form.message.trim()}`);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      <div className="wrap grid gap-14 pb-20 pt-14 md:pt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div>
          <h1 className="display-xl">Let’s talk <em className="text-primary">print.</em></h1>
          <p className="mt-6 max-w-[40ch] text-[18px] leading-relaxed text-on-surface-variant md:text-[20px]">
            Tell us what you need and we’ll reply with a quotation. A call or a WhatsApp message works just as well.
          </p>
          <ul className="mt-10 space-y-1">
            {SITE.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="display-md inline-flex min-h-12 items-center gap-3 underline-offset-4 hover:underline">
                  <Phone size={20} aria-hidden /> {p.label}
                </a>
              </li>
            ))}
            {SITE.email && (
              <li><a href={`mailto:${SITE.email}`} className="inline-flex min-h-12 items-center text-[18px] underline-offset-4 hover:underline">{SITE.email}</a></li>
            )}
          </ul>
          <p className="mt-6 text-[17px]">{SITE.hours}</p>
          <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 text-[17px] font-semibold underline underline-offset-4">
            <MapPin size={18} aria-hidden /> Get directions
          </a>
        </div>

        <form onSubmit={submit} className="self-start rounded-xl bg-accent p-6 text-on-surface md:p-10">
          <h2 className="display-md">Ask for a quote</h2>
          <div className="mt-6 grid gap-5 text-[15px] font-semibold sm:grid-cols-2">
            <label>Your name
              <input required autoComplete="name" value={form.name} onChange={set('name')} className={FIELD} />
            </label>
            <label>Business name (optional)
              <input autoComplete="organization" value={form.company} onChange={set('company')} className={FIELD} />
            </label>
            <label className="sm:col-span-2">What do you need? (optional)
              <select value={form.service} onChange={set('service')} className={FIELD}>
                <option value="">Choose a category</option>
                {CATEGORIES.map((c) => <option key={c.slug}>{c.name}</option>)}
                <option>Something else</option>
              </select>
            </label>
            <label className="sm:col-span-2">Details
              <textarea required rows={5} value={form.message} onChange={set('message')} placeholder="Product, size, quantity and deadline" className={FIELD} />
            </label>
          </div>
          <button type="submit" className="btn btn-red mt-6 w-full sm:w-auto">
            <MessageCircle size={18} aria-hidden /> Send on WhatsApp
          </button>
          <p className="mt-4 text-[15px]">WhatsApp opens with your message ready. You can attach artwork there.</p>
        </form>
      </div>

      <iframe title="Map to Bhoomika Digital" src={SITE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[420px] w-full border-0" />
    </div>
  );
}
