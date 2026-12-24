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
  'w-full h-10 md:h-11 px-3 bg-[#F5F3EE] border border-transparent text-[16px] md:text-[14px] text-[#0D0C14] placeholder:text-[#8A879A] outline-none transition-all duration-300 focus:bg-white focus:border-[#3A3480] focus:ring-4 focus:ring-[#3A3480]/10';

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-[10.5px] font-semibold tracking-[0.1em] uppercase text-[#6B6880]">{label}</label>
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
    { icon: MessageCircle, label: 'WhatsApp', value: BUSINESS.phoneDisplay, href: whatsappLink("Hi, I'd like to enquire about your printing services."), bg: '#2E3347', ext: true },
    { icon: Phone,         label: 'Call',     value: BUSINESS.phoneDisplay, href: PHONE_HREF,  bg: '#2E3347' },
    { icon: Mail,          label: 'Email',    value: BUSINESS.email,        href: mailtoLink(), bg: '#2E3347' },
  ];

  return (
    <div style={{ background: '#F5F3EE' }}>
      <PageHero
        eyebrow="Get in touch"
        image="/hero-building.webp"
        title={["Let's talk", '[print.]']}
        accent="#8E4A6A"
        intro="Tell us what you need and we'll reply with options and a price, usually within one business day."
      />

      <section className="max-w-[1920px] mx-auto px-5 md:px-8 lg:px-10 pt-6 md:pt-10 pb-10 md:pb-14 grid lg:grid-cols-[1.4fr_0.6fr] gap-5 lg:gap-8 items-start">

        {/* ── Form ── */}
        <Reveal>
          <form
            className="bg-white border border-[#DCD8D0] p-4 md:p-7"
            onSubmit={(e) => { e.preventDefault(); window.open(waLink, '_blank', 'noopener,noreferrer'); }}
          >
            <h2 className="font-display text-[#0D0C14]" style={{ fontWeight: 700, fontSize: 'clamp(18px, 1.8vw, 24px)', lineHeight: 1.05, letterSpacing: '-0.03em' }}>
              Send an enquiry
            </h2>
            <p className="mt-1.5 text-[12.5px] md:text-[13px] text-[#5E5B6E]">Fill in what you can. Your message opens in WhatsApp or your email app, ready to send.</p>

            <div className="mt-4 md:mt-5 grid sm:grid-cols-2 gap-x-3 gap-y-3">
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
                  <textarea id="c-message" rows={3} className={`${FIELD} h-auto py-3 resize-none`} value={form.message} onChange={set('message')}
                    placeholder="Product, size, quantity and when you need it" />
                </Field>
              </div>
            </div>

            <div className="mt-4 md:mt-5 flex flex-col sm:flex-row gap-2">
              <button type="submit" className="btn btn-primary btn-sm sm:flex-1" style={{ height: 42 }}><MessageCircle size={16} /> Send on WhatsApp</button>
              <a href={mailLink} className="btn btn-ghost btn-sm" style={{ height: 42 }}><Send size={14} /> Send by email</a>
            </div>
          </form>
        </Reveal>

        {/* ── Side column ── */}
        <div className="flex flex-col gap-3 lg:sticky lg:top-24">
          <Stagger className="grid grid-cols-3 lg:grid-cols-1 gap-2">
            {quick.map((q) => {
              const Icon = q.icon;
              return (
                <StaggerItem key={q.label}>
                  <a href={q.href} {...(q.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex flex-col lg:flex-row items-center lg:items-center text-center lg:text-left gap-1.5 lg:gap-3 bg-white border border-[#DCD8D0] p-2.5 lg:p-3 transition-colors hover:border-[#0D0C14]">
                    <span className="grid place-items-center w-8 h-8 lg:w-9 lg:h-9 shrink-0 text-white" style={{ background: q.bg }}>
                      <Icon size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] lg:text-[10px] font-semibold lg:font-medium lg:tracking-[0.14em] lg:uppercase text-[#0D0C14] lg:text-[#6B6880]">{q.label}</span>
                      <span className="hidden lg:block font-semibold text-[13px] text-[#0D0C14] truncate">{q.value}</span>
                    </span>
                    <ArrowUpRight size={15} className="hidden lg:block text-[#0D0C14] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </StaggerItem>
              );
            })}
          </Stagger>

          <Reveal delay={0.15}>
            <div className="relative overflow-hidden p-4 bg-white border border-[#DCD8D0] text-[#0D0C14]">
              <div className="relative flex items-start gap-3">
                <MapPin size={16} style={{ color: '#2E3347' }} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-display text-[15px]" style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>Visit the shop</p>
                  <p className="mt-0.5 text-[#5E5B6E] text-[12.5px]">{BUSINESS.city}, {BUSINESS.region}</p>
                </div>
              </div>
              <div className="relative mt-3 flex items-start gap-3">
                <Clock size={16} style={{ color: '#2E3347' }} className="mt-0.5 shrink-0" />
                <div className="text-[12.5px] text-[#5E5B6E] leading-relaxed">
                  <p>{BUSINESS.hours.weekdays}</p>
                  <p>{BUSINESS.hours.sunday}</p>
                </div>
              </div>
              <div className="relative mt-3 aspect-[16/10] overflow-hidden bg-[#ECE8E0]">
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
