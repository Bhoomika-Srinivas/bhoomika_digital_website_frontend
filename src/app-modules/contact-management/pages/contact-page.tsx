import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Clock, Mail, ArrowUpRight, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS, PHONE_HREF, mailtoLink, whatsappLink } from '@/config/business';

const C = {
  bg:      '#F8F6F2',
  primary: '#682c1d',
  red:     '#ec2c24',
  gold:    '#dca87c',
  text:    '#2a1710',
  muted:   '#6b5c54',
  input:   '#EDEBE7',
  wa:      '#25D366',
};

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

const INFO = [
  {
    icon: Phone,
    label: 'Call & WhatsApp',
    lines: [BUSINESS.phoneDisplay],
    href: PHONE_HREF,
  },
  {
    icon: Clock,
    label: 'Working Hours',
    lines: [BUSINESS.hours.weekdays, BUSINESS.hours.sunday],
  },
  {
    icon: Mail,
    label: 'Write to Us',
    lines: [BUSINESS.email],
    href: mailtoLink(),
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    lines: [`${BUSINESS.city}, ${BUSINESS.region}`],
  },
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-[6px]">
      <label
        style={{
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.04em',
          color: C.muted,
          fontFamily: 'Inter, sans-serif',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

const inputBase: React.CSSProperties = {
  width: '100%',
  padding: '13px 16px',
  background: C.input,
  border: 'none',
  borderRadius: '10px',
  fontSize: '14px',
  color: C.text,
  fontFamily: 'Inter, sans-serif',
  outline: 'none',
  transition: 'background 0.18s',
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', service: '', company: '', message: '',
  });

  const set = (k: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm(prev => ({ ...prev, [k]: e.target.value }));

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

  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>

      {/* ── PAGE HEADER ── */}
      <div className="w-full pt-16 pb-10 px-5 md:px-16 max-w-[1280px] mx-auto">
        <motion.span
          className="block mb-3"
          style={{ fontSize: '11px', letterSpacing: '0.2em', color: C.red, fontFamily: 'Inter, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Get in Touch
        </motion.span>
        <motion.h1
          style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(32px, 4vw, 54px)', fontWeight: 700, color: C.text, letterSpacing: '-0.02em', lineHeight: 1.08 }}
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          Let's talk{' '}
          <em style={{ fontStyle: 'italic', color: C.primary }}>print.</em>
        </motion.h1>
      </div>

      {/* ── MAIN GRID ── */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-16 pb-16">
        <motion.div
          className="grid lg:grid-cols-[1fr_320px] gap-6 items-start"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >

          {/* ── FORM CARD ── */}
          <div
            className="p-8 md:p-10"
            style={{ background: '#ffffff', borderRadius: '20px', border: '1px solid rgba(104,44,29,0.07)' }}
          >
            <div className="grid sm:grid-cols-2 gap-5">

              <Field label="Name">
                <input
                  style={inputBase}
                  placeholder="Your full name"
                  value={form.name}
                  onChange={set('name')}
                  onFocus={e => (e.target.style.background = '#E6E3DF')}
                  onBlur={e => (e.target.style.background = C.input)}
                />
              </Field>

              <Field label="Email">
                <input
                  type="email"
                  style={inputBase}
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={set('email')}
                  onFocus={e => (e.target.style.background = '#E6E3DF')}
                  onBlur={e => (e.target.style.background = C.input)}
                />
              </Field>

              <Field label="Phone / WhatsApp">
                <input
                  type="tel"
                  style={inputBase}
                  placeholder="+91 ••••• •••••"
                  value={form.phone}
                  onChange={set('phone')}
                  onFocus={e => (e.target.style.background = '#E6E3DF')}
                  onBlur={e => (e.target.style.background = C.input)}
                />
              </Field>

              <Field label="Service Required">
                <select
                  style={{ ...inputBase, appearance: 'none', cursor: 'pointer', color: form.service ? C.text : C.muted }}
                  value={form.service}
                  onChange={set('service')}
                  onFocus={e => (e.target.style.background = '#E6E3DF')}
                  onBlur={e => (e.target.style.background = C.input)}
                >
                  <option value="" disabled>Choose a service…</option>
                  {SERVICES.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </Field>

              <Field label="Company / Brand">
                <input
                  style={inputBase}
                  placeholder="Your business name"
                  value={form.company}
                  onChange={set('company')}
                  onFocus={e => (e.target.style.background = '#E6E3DF')}
                  onBlur={e => (e.target.style.background = C.input)}
                />
              </Field>

            </div>

            <div className="mt-5">
              <Field label="Message / Special Requests">
                <textarea
                  rows={5}
                  style={{ ...inputBase, resize: 'none' }}
                  placeholder="Tell us what you need — quantities, sizes, deadlines, anything…"
                  value={form.message}
                  onChange={set('message')}
                  onFocus={e => (e.target.style.background = '#E6E3DF')}
                  onBlur={e => (e.target.style.background = C.input)}
                />
              </Field>
            </div>

            {/* BUTTONS */}
            <div className="mt-8 flex items-center gap-3 flex-wrap">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-[14px] font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ background: C.primary, color: '#fff', borderRadius: '50px', fontFamily: 'Inter, sans-serif' }}
              >
                <MessageCircle size={15} />
                WhatsApp Us
              </a>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-[50px] h-[50px] flex items-center justify-center flex-shrink-0 transition-opacity hover:opacity-80"
                style={{ background: C.input, borderRadius: '50px' }}
                aria-label="WhatsApp"
              >
                <ArrowUpRight size={18} style={{ color: C.text }} />
              </a>

              <a
                href={mailLink}
                className="inline-flex items-center gap-2 px-6 py-[13px] text-sm font-semibold transition-opacity hover:opacity-80"
                style={{ border: `1.5px solid rgba(104,44,29,0.15)`, borderRadius: '50px', color: C.muted, fontFamily: 'Inter, sans-serif' }}
              >
                Send Email
              </a>
            </div>
          </div>

          {/* ── SIDE COLUMN ── */}
          <div className="flex flex-col gap-5 lg:sticky lg:top-24">

            {/* Map card */}
            <div className="relative overflow-hidden" style={{ borderRadius: '20px', aspectRatio: '4/5' }}>
              <iframe
                title="Bhoomika Digital Location"
                src={BUSINESS.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 'none', display: 'block', position: 'absolute', inset: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Location tag overlay */}
              <div
                className="absolute top-4 right-4 px-4 py-2 pointer-events-none"
                style={{ background: 'rgba(255,255,255,0.90)', backdropFilter: 'blur(8px)', borderRadius: '50px' }}
              >
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.10em', color: C.text, fontFamily: 'Inter, sans-serif', textTransform: 'uppercase' }}>
                  Find Us
                </span>
              </div>
              {/* Bottom caption */}
              <div
                className="absolute bottom-0 left-0 right-0 p-5 pointer-events-none"
                style={{ background: 'linear-gradient(to top, rgba(42,23,16,0.75) 0%, transparent 100%)' }}
              >
                <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: '20px', fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>
                  Visit our <em style={{ fontStyle: 'italic', color: C.gold }}>studio</em>
                </p>
                <p className="mt-1" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.70)', fontFamily: 'Inter, sans-serif' }}>
                  {BUSINESS.city} · Open Mon – Sat, 9am to 7pm
                </p>
              </div>
            </div>

            {/* WhatsApp quick-link */}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 transition-opacity hover:opacity-90"
              style={{ background: C.wa, borderRadius: '16px' }}
            >
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <MessageCircle size={18} color="#fff" />
              </div>
              <div>
                <p style={{ fontSize: '13px', fontWeight: 700, color: '#fff', fontFamily: 'Inter, sans-serif' }}>
                  Chat on WhatsApp
                </p>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.75)', fontFamily: 'Inter, sans-serif' }}>
                  Usually within 1 hour
                </p>
              </div>
              <ArrowUpRight size={16} color="rgba(255,255,255,0.7)" className="ml-auto" />
            </a>

          </div>

        </motion.div>
      </div>

      {/* ── INFO STRIP ── */}
      <div style={{ borderTop: `1px solid rgba(104,44,29,0.08)` }}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-16 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {INFO.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  className="flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                    style={{ background: C.input }}
                  >
                    <Icon size={20} style={{ color: C.primary }} />
                  </div>
                  <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: '17px', fontWeight: 700, color: C.text, marginBottom: '8px' }}>
                    {item.label}
                  </p>
                  {item.lines.map(line => (
                    item.href ? (
                      <a key={line} href={item.href} className="hover:underline underline-offset-4" style={{ fontSize: '14px', color: C.muted, fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>
                        {line}
                      </a>
                    ) : (
                      <p key={line} style={{ fontSize: '14px', color: C.muted, fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>
                        {line}
                      </p>
                    )
                  ))}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
