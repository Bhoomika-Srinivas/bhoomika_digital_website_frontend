import { useState } from 'react';
import { Phone, Clock, Mail, MessageCircle, MapPin, Send, ArrowUpRight } from 'lucide-react';
import { BUSINESS, PHONE_HREF, mailtoLink, whatsappLink } from '@/config/business';
import { PageHero } from '@/components/brand/page-hero';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/motion';

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  company: string;
  message: string;
}

const SERVICES = [
  'Business Stationery',
  'Marketing & Promotional',
  'Signage & Glow Boards',
  'Events & Exhibitions',
  'Corporate Space Branding',
  'Apparel & Merchandise',
  'Other / Not Sure',
];

const FIELD =
  'w-full h-12 px-4 rounded-2xl bg-[#F5F3EE] border border-transparent text-[15px] text-[#0D0C14] placeholder:text-[#8A879A] outline-none transition-all duration-300 focus:bg-white focus:border-[#2D24B5] focus:ring-4 focus:ring-[#2D24B5]/10';

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#5E5B6E]">{label}</label>
      {children}
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', service: '', company: '', message: '' });

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const details = [
    form.name    && `Name: ${form.name}`,
    form.company && `Company: ${form.company}`,
    form.phone   && `Phone: ${form.phone}`,
    form.email   && `Email: ${form.email}`,
    form.service && `Service: ${form.service}`,
  ].filter(Boolean).join('\n');

  const enquiry  = `Hi ${BUSINESS.name}! I'd like to get a quote.${details ? `\n\n${details}` : ''}${form.message ? `\n\n${form.message}` : ''}`;
  const waLink   = whatsappLink(enquiry);
  const mailLink = mailtoLink(`Enquiry${form.name ? ` from ${form.name}` : ''}`, enquiry);

  const quick = [
    { icon: MessageCircle, label: 'WhatsApp', value: BUSINESS.phoneDisplay, href: whatsappLink("Hi, I'd like to enquire about your printing services."), bg: '#25D366', ext: true },
    { icon: Phone,         label: 'Call',     value: BUSINESS.phoneDisplay, href: PHONE_HREF,  bg: '#4CC3F0' },
    { icon: Mail,          label: 'Email',    value: BUSINESS.email,        href: mailtoLink(), bg: '#D4007E' },
  ];

  return (
    <div style={{ background: '#F5F3EE' }}>
      <PageHero
        eyebrow="Get in touch"
        title={["Let's talk", '[print.]']}
        accent="#D4007E"
        intro="Tell us what you need and we'll reply with options and a price, usually within one business day."
      />

      <section className="max-w-[1320px] mx-auto px-5 md:px-12 py-14 md:py-20 grid lg:grid-cols-[1.25fr_0.75fr] gap-8 lg:gap-12 items-start">

        {/* ── Form ── */}
        <Reveal>
          <form
            className="rounded-[28px] bg-white border border-[#DCD8D0] p-5 md:p-10 shadow-[0_30px_60px_-40px_rgba(13,12,20,0.35)]"
            onSubmit={(e) => { e.preventDefault(); window.open(waLink, '_blank', 'noopener,noreferrer'); }}
          >
            <h2 className="font-display text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(26px, 3vw, 38px)', lineHeight: 1, letterSpacing: '-0.03em' }}>
              Send an enquiry
            </h2>
            <p className="mt-2 text-[14px] text-[#5E5B6E]">Fill in what you can. Your message opens in WhatsApp or your email app, ready to send.</p>

            <div className="mt-8 grid sm:grid-cols-2 gap-x-4 gap-y-5">
              <Field label="Name" htmlFor="c-name"><input id="c-name" className={FIELD} value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" /></Field>
              <Field label="Email" htmlFor="c-email"><input id="c-email" type="email" className={FIELD} value={form.email} onChange={set('email')} placeholder="you@company.com" autoComplete="email" /></Field>
              <Field label="Phone / WhatsApp" htmlFor="c-phone"><input id="c-phone" type="tel" className={FIELD} value={form.phone} onChange={set('phone')} placeholder="+91" autoComplete="tel" /></Field>
              <Field label="Service" htmlFor="c-service">
                <select id="c-service" className={`${FIELD} pr-10 cursor-pointer`} value={form.service} onChange={set('service')}>
                  <option value="">Choose a service</option>
                  {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Company / brand" htmlFor="c-company"><input id="c-company" className={FIELD} value={form.company} onChange={set('company')} placeholder="Optional" autoComplete="organization" /></Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="What do you need?" htmlFor="c-message">
                  <textarea id="c-message" rows={5} className={`${FIELD} h-auto py-3 resize-none`} value={form.message} onChange={set('message')}
                    placeholder="Product, size, quantity and when you need it" />
                </Field>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button type="submit" className="btn btn-primary sm:flex-1"><MessageCircle size={18} /> Send on WhatsApp</button>
              <a href={mailLink} className="btn btn-ghost"><Send size={16} /> Send by email</a>
            </div>
          </form>
        </Reveal>

        {/* ── Side column ── */}
        <div className="flex flex-col gap-4 lg:sticky lg:top-28">
          <Stagger className="flex flex-col gap-3">
            {quick.map((q) => {
              const Icon = q.icon;
              return (
                <StaggerItem key={q.label}>
                  <a href={q.href} {...(q.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group lift flex items-center gap-4 rounded-[20px] bg-white border border-[#DCD8D0] p-4">
                    <span className="grid place-items-center w-12 h-12 shrink-0 rounded-2xl text-white transition-transform duration-500 group-hover:rotate-12" style={{ background: q.bg }}>
                      <Icon size={21} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#5E5B6E]">{q.label}</span>
                      <span className="block font-semibold text-[15px] text-[#0D0C14] truncate">{q.value}</span>
                    </span>
                    <ArrowUpRight size={18} className="text-[#0D0C14] transition-transform duration-500 group-hover:rotate-45" />
                  </a>
                </StaggerItem>
              );
            })}
          </Stagger>

          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-[24px] p-6 text-white" style={{ background: '#0D0C14' }}>
              <div className="absolute inset-0 halftone pointer-events-none" style={{ color: 'rgba(76,195,240,0.35)', WebkitMaskImage: 'radial-gradient(circle at 100% 0%, black, transparent 60%)', maskImage: 'radial-gradient(circle at 100% 0%, black, transparent 60%)' }} />
              <div className="relative flex items-start gap-3">
                <MapPin size={20} style={{ color: '#F4D64A' }} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-display text-[22px]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>Visit the shop</p>
                  <p className="mt-1 text-white/65 text-[14px]">{BUSINESS.city}, {BUSINESS.region}</p>
                </div>
              </div>
              <div className="relative mt-5 flex items-start gap-3">
                <Clock size={20} style={{ color: '#4CC3F0' }} className="mt-0.5 shrink-0" />
                <div className="text-[14px] text-white/75 leading-relaxed">
                  <p>{BUSINESS.hours.weekdays}</p>
                  <p>{BUSINESS.hours.sunday}</p>
                </div>
              </div>
              <div className="relative mt-6 aspect-[4/3] rounded-2xl overflow-hidden bg-white/5">
                <iframe
                  title={`${BUSINESS.name} location`}
                  src={BUSINESS.mapEmbedUrl}
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
