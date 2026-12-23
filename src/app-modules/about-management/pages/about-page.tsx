import { useEffect, useRef, useState } from 'react';
import { BUSINESS } from '@/config/business';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Zap, Target, Gem, Users } from 'lucide-react';

const C = {
  bg:    '#682c1d',
  dark:  '#3d1a11',
  teal:  '#325850',
  cream: '#F8F6F2',
  red:   '#ec2c24',
  gold:  '#dca87c',
  text:  '#2a1710',
  muted: '#6b5c54',
};

function Counter({ to, suffix = '', decimal = false }: { to: number; suffix?: string; decimal?: boolean }) {
  const [count, setCount] = useState(decimal ? to : 0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || decimal) return;
    const duration = 1800;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setCount(Math.floor(ease * to));
      if (t < 1) requestAnimationFrame(tick);
      else setCount(to);
    };
    requestAnimationFrame(tick);
  }, [inView, to, decimal]);

  return (
    <span ref={ref}>
      {decimal ? to.toFixed(1) : count.toLocaleString('en-IN')}{suffix}
    </span>
  );
}

const STATS = [
  { to: 500,   suffix: '+', label: 'Businesses Served' },
  { to: 50000, suffix: '+', label: 'Orders Delivered' },
  { to: 10,    suffix: '+', label: 'Years of Craft' },
  { to: 4.9,   suffix: '★', label: 'Average Rating', decimal: true },
];

const CAPABILITIES = [
  { num: '01', title: 'Business Stationery',      desc: 'Cards, letterheads, bill books, ID cards — the foundation of every professional brand.' },
  { num: '02', title: 'Marketing & Promotional',  desc: 'Flyers, brochures, posters, and standees that drive campaigns and move people.' },
  { num: '03', title: 'Signage & Glow Boards',    desc: 'LED acrylic boards, backlit signs, and exterior displays that command attention.' },
  { num: '04', title: 'Events & Exhibitions',     desc: 'Backdrops, canopies, flags, and registration kits for total event presence.' },
  { num: '05', title: 'Corporate Space Branding', desc: 'Glass films, wall graphics, acrylic name boards — your office as a brand statement.' },
  { num: '06', title: 'Apparel & Merchandise',    desc: 'Branded t-shirts, caps, and merchandise that extend your brand beyond print.' },
];

const PROCESS = [
  { step: '01', title: 'Brief & Design',      desc: 'Share your requirements and artwork. Our team reviews files and clarifies every specification.' },
  { step: '02', title: 'Material Selection',  desc: 'We recommend the right substrate, finish, and technique to match your goal and budget.' },
  { step: '03', title: 'Precision Printing',  desc: 'Your job runs on calibrated presses with colour-managed output and tight tolerances.' },
  { step: '04', title: 'QC & Delivery',       desc: 'Every piece is inspected before it leaves our facility. On time, every time.' },
];

const VALUES = [
  { icon: Zap,    title: 'Speed',       desc: 'Expedited production that never compromises on quality. We understand how business moves.' },
  { icon: Target, title: 'Precision',   desc: 'Colour-managed workflows and exacting quality control on every single job.' },
  { icon: Gem,    title: 'Premium',     desc: 'Only the finest stocks, inks, and finishes — sourced from world-class suppliers.' },
  { icon: Users,  title: 'Partnership', desc: 'Long-term relationships built on consistent results, responsive service, and trust.' },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY      = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="overflow-x-hidden" style={{ background: C.cream }}>

      {/* ══ HERO ══ */}
      <section ref={heroRef} className="relative min-h-[72vh] flex items-center overflow-hidden" style={{ background: C.bg }}>
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <div className="absolute inset-0"
            style={{ background: `radial-gradient(circle at 70% 30%, rgba(236,44,36,0.10), transparent 50%), ${C.bg}` }} />
          <div className="absolute w-[700px] h-[700px] rounded-full pointer-events-none"
            style={{ background: `radial-gradient(circle, rgba(61,26,17,0.8) 0%, transparent 70%)`, right: '-200px', bottom: '-200px' }} />
        </motion.div>

        <div className="absolute inset-0 flex items-center pointer-events-none select-none overflow-hidden" aria-hidden>
          <span className="font-black leading-none whitespace-nowrap"
            style={{ fontSize: '28vw', fontFamily: "'Fraunces', Georgia, serif", color: 'rgba(255,255,255,0.025)', marginLeft: '-1vw' }}>
            CRAFT
          </span>
        </div>

        <motion.div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-16 py-24" style={{ opacity: textOpacity }}>
          <motion.div className="flex items-center gap-3 mb-10"
            initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}>
            <motion.div className="h-px" style={{ background: C.gold }}
              initial={{ width: 0 }} animate={{ width: 44 }}
              transition={{ duration: 0.8, delay: 0.2 }} />
            <span style={{ fontSize: '11px', letterSpacing: '0.22em', color: C.gold, fontFamily: 'Inter, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}>
              About Us
            </span>
          </motion.div>

          <motion.h1 className="max-w-3xl mb-8"
            style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(38px, 5.5vw, 72px)', lineHeight: 1.08, letterSpacing: '-0.02em', fontWeight: 700, color: C.cream }}
            initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}>
            Precision print.{' '}
            <em style={{ fontStyle: 'italic', color: C.gold }}>Powerful</em> brands.
          </motion.h1>

          <motion.p className="max-w-xl"
            style={{ fontSize: 'clamp(16px, 1.5vw, 19px)', color: 'rgba(248,246,242,0.60)', fontFamily: 'Inter, sans-serif', lineHeight: 1.7 }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] }}>
            Bhoomika Digital was built on one belief — that great print changes how a business is perceived.
            Every card, board, and banner we produce is a statement of your brand's ambition.
          </motion.p>
        </motion.div>
      </section>

      {/* ══ STATS ══ */}
      <section style={{ background: C.cream, borderBottom: `1px solid rgba(104,44,29,0.10)` }}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-16 py-16 md:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
            {STATS.map((s, i) => (
              <motion.div key={s.label}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
                <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700, color: C.bg, letterSpacing: '-0.03em', lineHeight: 1 }}>
                  <Counter to={s.to} suffix={s.suffix} decimal={s.decimal} />
                </div>
                <p className="mt-2" style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: C.muted, fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ OUR STORY ══ */}
      <section className="py-[100px] md:py-[130px]" style={{ background: C.teal }}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-16">
          <div className="grid md:grid-cols-2 gap-14 md:gap-20 items-center">
            <div>
              <motion.span className="block mb-4"
                style={{ fontSize: '11px', letterSpacing: '0.2em', color: C.gold, fontFamily: 'Inter, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                Our Story
              </motion.span>
              <motion.h2 className="mb-8"
                style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(28px, 3.5vw, 46px)', fontWeight: 700, color: '#ffffff', lineHeight: 1.12, letterSpacing: '-0.02em' }}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                From a single machine to a full print ecosystem.
              </motion.h2>
              {[
                `We started as a small print shop in ${BUSINESS.city} with a single offset machine and an obsession with quality. Every job taught us something new — about materials, colour science, and what it truly means to represent a brand in print.`,
                'Today, we run a full-service print and branding facility serving companies across India who refuse to settle for mediocre — from first-time founders to enterprise teams running multi-location rollouts.',
                "What hasn't changed is our standard. We still treat every order as if it were our own brand on the line.",
              ].map((para, i) => (
                <motion.p key={i} className="mb-5 last:mb-0"
                  style={{ fontSize: 'clamp(14px, 1.3vw, 17px)', color: 'rgba(255,255,255,0.68)', fontFamily: 'Inter, sans-serif', lineHeight: 1.75 }}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.1 }}>
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.div className="relative"
              initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl" style={{ border: '1px solid rgba(255,255,255,0.10)' }}>
                <img loading="lazy"
                  src="https://loremflickr.com/700/880/printing,press,production,machine?lock=501"
                  alt="Bhoomika Digital production facility"
                  className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 px-5 py-4 rounded-xl shadow-xl"
                style={{ background: C.bg, border: `1px solid ${C.gold}30` }}>
                <p style={{ fontSize: '11px', letterSpacing: '0.15em', color: C.gold, fontFamily: 'Inter, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}>
                  Est. in {BUSINESS.city}
                </p>
                <p style={{ fontSize: '22px', fontFamily: "'Fraunces', Georgia, serif", fontWeight: 700, color: C.cream, lineHeight: 1.1 }}>
                  Since 2014
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ FOUNDER MESSAGE (shown once BUSINESS.founderName is set) ══ */}
      {BUSINESS.founderName && (
      <section className="py-[100px] md:py-[130px]" style={{ background: C.cream }}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-16">
          <motion.div className="grid md:grid-cols-[340px_1fr] gap-14 md:gap-20 items-start"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}>

            <div className="flex flex-col items-center md:items-start">
              <div className="relative w-[260px] md:w-full aspect-[3/4] overflow-hidden rounded-2xl"
                style={{ border: `1px solid rgba(104,44,29,0.12)` }}>
                {/* Replace src with the founder's actual photo */}
                <img loading="lazy"
                  src={BUSINESS.founderPhoto || '/logo.jpg'}
                  alt="Founder — Bhoomika Digital"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(42,23,16,0.50) 0%, transparent 50%)' }} />
              </div>
              <div className="mt-5 text-center md:text-left">
                <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: '20px', fontWeight: 700, color: C.text, lineHeight: 1.1 }}>
                  {BUSINESS.founderName}
                </p>
                <p className="mt-1" style={{ fontSize: '12px', letterSpacing: '0.14em', color: C.muted, fontFamily: 'Inter, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}>
                  Founder & CEO, Bhoomika Digital
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <motion.span className="block mb-6"
                style={{ fontSize: '11px', letterSpacing: '0.2em', color: C.red, fontFamily: 'Inter, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                A Message from Our Founder
              </motion.span>

              <div style={{ fontSize: '80px', fontFamily: "'Fraunces', Georgia, serif", color: `${C.bg}15`, lineHeight: 0.7, marginBottom: '16px' }} aria-hidden>
                "
              </div>

              <motion.blockquote
                style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(20px, 2.5vw, 30px)', fontWeight: 600, color: C.text, lineHeight: 1.45, letterSpacing: '-0.01em' }}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                Print is not just paper and ink. It is the first physical handshake between a brand and its customer.
                We built Bhoomika Digital to make that moment extraordinary — for every business, at every scale.
              </motion.blockquote>

              <motion.div className="mt-10 space-y-4"
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                {[
                  'When I started this company, I had one printing machine and one principle: no job leaves our facility unless it is something I would be proud to hand to my own client.',
                  'Over the years, that principle has become the culture. Our team, our processes, and our partnerships are all built around delivering work that earns the trust of serious brands.',
                  'Whether you are placing your first order or your five hundredth — you have our commitment that your brand will be treated with the same care as ours.',
                ].map((para, i) => (
                  <p key={i} style={{ fontSize: 'clamp(14px, 1.2vw, 16px)', color: C.muted, fontFamily: 'Inter, sans-serif', lineHeight: 1.75 }}>
                    {para}
                  </p>
                ))}
              </motion.div>

              <motion.div className="mt-10 pt-8 flex items-center gap-6"
                style={{ borderTop: `1px solid rgba(104,44,29,0.12)` }}
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                <div>
                  <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: '28px', fontStyle: 'italic', color: C.bg, lineHeight: 1 }}>
                    {BUSINESS.founderName}
                  </p>
                  <p className="mt-1" style={{ fontSize: '11px', letterSpacing: '0.14em', color: C.muted, fontFamily: 'Inter, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}>
                    Founder & CEO
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
      )}

      {/* ══ CAPABILITIES ══ */}
      <section className="py-[100px] md:py-[130px]" style={{ background: '#ffffff' }}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-16">
          <div className="mb-16">
            <motion.span className="block mb-3"
              style={{ fontSize: '11px', letterSpacing: '0.2em', color: C.red, fontFamily: 'Inter, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              What We Do
            </motion.span>
            <motion.h2
              style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: 700, color: C.text, letterSpacing: '-0.02em' }}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}>
              Full-service print & branding
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap, i) => (
              <motion.div key={cap.num}
                className="p-8 group transition-all duration-300 hover:-translate-y-1"
                style={{ background: C.cream, border: '1px solid rgba(104,44,29,0.08)', borderRadius: '16px' }}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }} transition={{ duration: 0.55, delay: i * 0.07 }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = C.gold)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(104,44,29,0.08)')}>
                <span className="block mb-5"
                  style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.10em', color: C.red, fontFamily: 'Inter, sans-serif' }}>
                  {cap.num}
                </span>
                <h3 className="mb-3"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: '20px', fontWeight: 700, color: C.text, lineHeight: 1.2 }}>
                  {cap.title}
                </h3>
                <p style={{ fontSize: '14px', color: C.muted, fontFamily: 'Inter, sans-serif', lineHeight: 1.65 }}>
                  {cap.desc}
                </p>
                <div className="mt-6 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                  style={{ background: `linear-gradient(to right, ${C.red}, transparent)` }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PROCESS ══ */}
      <section className="py-[100px] md:py-[130px]" style={{ background: C.dark }}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-16">
          <div className="mb-16">
            <motion.span className="block mb-3"
              style={{ fontSize: '11px', letterSpacing: '0.2em', color: C.gold, fontFamily: 'Inter, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              How We Work
            </motion.span>
            <motion.h2
              style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: 700, color: C.cream, letterSpacing: '-0.02em' }}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}>
              From brief to delivery
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS.map((p, i) => (
              <motion.div key={p.step}
                className="relative p-7"
                style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px' }}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }} transition={{ duration: 0.55, delay: i * 0.1 }}>
                <span className="block mb-6"
                  style={{ fontSize: '42px', fontFamily: "'Fraunces', Georgia, serif", fontWeight: 700, color: 'rgba(220,168,124,0.15)', lineHeight: 1 }}>
                  {p.step}
                </span>
                <h3 className="mb-3"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: '19px', fontWeight: 700, color: C.cream }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: '13px', color: 'rgba(248,246,242,0.50)', fontFamily: 'Inter, sans-serif', lineHeight: 1.65 }}>
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ VALUES ══ */}
      <section className="py-[100px] md:py-[130px]" style={{ background: C.cream }}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-16">
          <div className="mb-16">
            <motion.span className="block mb-3"
              style={{ fontSize: '11px', letterSpacing: '0.2em', color: C.red, fontFamily: 'Inter, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              Our Values
            </motion.span>
            <motion.h2
              style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: 700, color: C.text, letterSpacing: '-0.02em' }}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}>
              What drives every job
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title}
                  className="flex gap-7 p-8 group transition-all duration-300"
                  style={{ background: '#ffffff', border: '1px solid rgba(104,44,29,0.08)', borderRadius: '16px' }}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.09 }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = C.gold)}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(104,44,29,0.08)')}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `rgba(104,44,29,0.08)` }}>
                    <Icon size={18} style={{ color: C.bg }} />
                  </div>
                  <div>
                    <h3 className="mb-2"
                      style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: '20px', fontWeight: 700, color: C.text }}>
                      {v.title}
                    </h3>
                    <p style={{ fontSize: '14px', color: C.muted, fontFamily: 'Inter, sans-serif', lineHeight: 1.65 }}>
                      {v.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="py-[100px] md:py-[130px]" style={{ background: C.bg }}>
        <div className="max-w-[1280px] mx-auto px-5 md:px-16 text-center">
          <motion.h2 className="mb-6"
            style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(32px, 4.5vw, 58px)', fontWeight: 700, color: C.cream, letterSpacing: '-0.02em', lineHeight: 1.08 }}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Ready to make your brand{' '}
            <em style={{ fontStyle: 'italic', color: C.gold }}>unforgettable?</em>
          </motion.h2>
          <motion.p className="mb-10 max-w-lg mx-auto"
            style={{ fontSize: 'clamp(15px, 1.4vw, 18px)', color: 'rgba(248,246,242,0.55)', fontFamily: 'Inter, sans-serif', lineHeight: 1.65 }}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }}>
            Talk to our team. Get a custom quote. Start building a brand that commands respect.
          </motion.p>
          <motion.div className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.22 }}>
            <Link to="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-10 py-4 font-semibold text-sm hover:opacity-90 transition-opacity group"
              style={{ background: C.red, color: '#fff', borderRadius: '4px' }}>
              Get a Quote
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/solutions"
              className="inline-flex items-center justify-center gap-2.5 px-10 py-4 font-semibold text-sm hover:opacity-80 transition-opacity"
              style={{ border: '1px solid rgba(255,255,255,0.20)', color: C.cream, borderRadius: '4px' }}>
              See Our Work
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
