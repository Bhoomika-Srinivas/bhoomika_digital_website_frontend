import { useState, useMemo, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Paperclip, ArrowLeft, ArrowRight, X, CheckCircle, Send, MessageCircle, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getProductBySlug, getProductsByCategory } from '@/shared/data/products';
import { ProductCard } from '@/components/products/product-card';
import { PageHero } from '@/components/brand/page-hero';
import { PrintArt } from '@/components/brand/print-art';
import { CATEGORY_VISUALS, visualFor } from '@/config/category-visuals';
import { CmykBar, CropMarks, Eyebrow, Reveal, Stagger, StaggerItem } from '@/components/motion/motion';
import { NotFound } from '@/layout/root-layout';
import { getCategoryBySlug } from '@/shared/data/categories';
import { cn } from '@/lib/utils';
import { BUSINESS, PHONE_HREF, mailtoLink, whatsappLink } from '@/config/business';

const SELECT =
  'w-full h-12 pl-4 pr-10 border border-[#DCD8D0] rounded-2xl text-[15px] text-[#0D0C14] bg-[#F5F3EE] outline-none focus:border-[#2D24B5] focus:ring-4 focus:ring-[#2D24B5]/10 transition-all cursor-pointer';

const INPUT =
  'w-full h-12 px-4 border border-[#DCD8D0] rounded-2xl text-[15px] text-[#0D0C14] bg-white outline-none focus:border-[#2D24B5] focus:ring-4 focus:ring-[#2D24B5]/10 transition-all placeholder:text-[#8A879A]';

export default function ProductPage() {
  const { categorySlug, productSlug } = useParams<{
    categorySlug: string;
    productSlug: string;
  }>();
  const navigate = useNavigate();

  const product  = useMemo(() => getProductBySlug(productSlug ?? ''), [productSlug]);
  const category = useMemo(() => getCategoryBySlug(categorySlug ?? ''), [categorySlug]);
  const opts     = product?.options;

  // Configuration state
  const [selectedSize,     setSelectedSize]     = useState(opts?.sizes?.[0] ?? '');
  const [selectedMaterial, setSelectedMaterial] = useState(opts?.materials?.[0] ?? '');
  const [selectedFinish,   setSelectedFinish]   = useState(opts?.finishes?.[0] ?? '');
  const [selectedPrintPos, setSelectedPrintPos] = useState(opts?.printPositions?.[0] ?? '');
  const [selectedColor,    setSelectedColor]    = useState(opts?.colors?.[0] ?? '');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    if (opts?.variants) {
      for (const [key, vals] of Object.entries(opts.variants)) init[key] = vals[0] ?? '';
    }
    return init;
  });
  const [quantity,       setQuantity]       = useState(opts?.quantities?.[0] ?? 1);
  const [customNote,     setCustomNote]     = useState('');
  const [designFileName, setDesignFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Modal state
  const [showModal,       setShowModal]       = useState(false);
  const [submitted,       setSubmitted]       = useState(false);
  const [contactName,     setContactName]     = useState('');
  const [contactCompany,  setContactCompany]  = useState('');
  const [contactPhone,    setContactPhone]    = useState('');
  const [contactEmail,    setContactEmail]    = useState('');
  const [contactMethod,   setContactMethod]   = useState<'WhatsApp' | 'Phone Call' | 'Email'>('WhatsApp');
  const [formError,       setFormError]       = useState('');

  if (!product || !category) return <NotFound />;

  function buildEnquiry(): string {
    const lines = [
      `Hi ${BUSINESS.name}! I'd like a quote for ${product!.name}.`,
      '',
      ...summaryRows.map(({ label, value }) => `${label}: ${value}`),
      '',
      `Name: ${contactName.trim()}`,
      contactCompany.trim() ? `Company: ${contactCompany.trim()}` : null,
      `Phone: ${contactPhone.trim()}`,
      `Email: ${contactEmail.trim()}`,
      `Preferred contact: ${contactMethod}`,
      designFileName ? '' : null,
      designFileName ? `I have my artwork ready (${designFileName}) and will share it in this chat.` : null,
    ];
    return lines.filter((l): l is string => typeof l === 'string').join('\n');
  }

  function handleSubmitQuote(e: React.FormEvent) {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim() || !contactEmail.trim()) {
      setFormError('Please fill in your name, phone, and email.');
      return;
    }
    setFormError('');
    const enquiry = buildEnquiry();
    // Hand the enquiry to WhatsApp or the visitor's email app, so it actually reaches the shop
    const target = contactMethod === 'Email'
      ? mailtoLink(`Quote request: ${product!.name}`, enquiry)
      : whatsappLink(enquiry);
    if (contactMethod === 'Email') {
      window.location.assign(target);
    } else {
      window.open(target, '_blank', 'noopener,noreferrer');
    }
    setSubmitted(true);
  }

  // Build summary rows for the quote panel
  const summaryRows = [
    { label: 'Product',  value: product.name },
    selectedSize     && { label: 'Size',          value: selectedSize },
    selectedMaterial && { label: 'Material',      value: selectedMaterial },
    selectedFinish   && { label: 'Finish',         value: selectedFinish },
    selectedPrintPos && { label: 'Print Position', value: selectedPrintPos },
    selectedColor    && { label: 'Colour',         value: selectedColor },
    ...Object.entries(selectedVariants).map(([k, v]) => v ? { label: k, value: v } : false),
    { label: 'Quantity', value: `${quantity} pcs` },
    designFileName   && { label: 'Artwork',        value: designFileName },
    customNote.trim() && { label: 'Notes',         value: customNote.trim() },
  ].filter(Boolean) as { label: string; value: string }[];

  const related = getProductsByCategory(category.slug).filter((p) => p.slug !== product.slug).slice(0, 4);
  const v = visualFor(category.slug);
  const facts = [
    opts?.sizes?.length ? { label: 'Sizes', value: opts.sizes.join(' · ') } : null,
    opts?.materials?.length ? { label: 'Materials', value: opts.materials.join(' · ') } : null,
    opts?.finishes?.length ? { label: 'Finishes', value: opts.finishes.join(' · ') } : null,
    { label: 'Minimum order', value: `${opts?.quantities?.[0] ?? 1} pcs` },
  ].filter((f): f is { label: string; value: string } => Boolean(f));

  return (
    <div className="bg-background">
      <PageHero
        eyebrow={category.name}
        title={[product.name]}
        intro={product.description}
        crumbs={[{ label: 'Home', to: '/' }, { label: category.name, to: `/category/${category.slug}` }, { label: product.name }]}
        accent={v.accent}
        actions={
          <>
            <a href="#configure" className="btn btn-primary">Configure &amp; get a quote <ArrowRight size={16} /></a>
            <a href={whatsappLink(`Hi ${BUSINESS.name}! I'd like a quote for ${product.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
              <MessageCircle size={17} /> WhatsApp
            </a>
          </>
        }
        aside={
          <div className="crop-marks text-white/50 max-w-[440px] md:ml-auto">
            <CropMarks />
            <div className="aspect-[4/5] rounded-[22px] overflow-hidden group" style={{ rotate: '-2deg' }}>
              {product.image
                ? <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                : <PrintArt plain category={category.slug} title={product.name} seed={product.slug} size="lg" />}
            </div>
          </div>
        }
      />

      <div id="configure" className="max-w-[1320px] mx-auto px-5 md:px-12 py-14 md:py-20 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start scroll-mt-24">

        {/* ── LEFT: what you can choose ── */}
        <Reveal className="lg:sticky lg:top-28">
          <Eyebrow>At a glance</Eyebrow>
          <h2 className="font-display mt-4 text-[#0D0C14]" style={{ fontWeight: 600, fontSize: 'clamp(30px, 3.6vw, 48px)', lineHeight: 0.95, letterSpacing: '-0.035em' }}>
            Made to your spec.
          </h2>
          <dl className="mt-8 divide-y divide-[#DCD8D0] border-y border-[#DCD8D0]">
            {facts.map((f) => (
              <div key={f.label} className="py-4 grid grid-cols-[110px_1fr] gap-4 text-[14px]">
                <dt className="font-semibold text-[#5E5B6E]">{f.label}</dt>
                <dd className="text-[#0D0C14] font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex items-start gap-3 rounded-2xl p-4 bg-white border border-[#DCD8D0]">
            <span className="grid place-items-center w-9 h-9 shrink-0 rounded-xl" style={{ background: '#F4D64A' }}><Sparkles size={17} color="#0D0C14" /></span>
            <p className="text-[13px] leading-relaxed text-[#5E5B6E]">
              <span className="font-semibold text-[#0D0C14]">No design yet?</span> Our team can create one for you. Just mention it in the instructions.
            </p>
          </div>
        </Reveal>

        {/* ── RIGHT: configurator ── */}
        <Reveal delay={0.1}>
          <div className="rounded-[28px] bg-white border border-[#DCD8D0] p-5 md:p-8 shadow-[0_30px_60px_-40px_rgba(13,12,20,0.35)]">
            <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[#5E5B6E]">Configure</p>
            <div className="mt-5 space-y-4">
              {opts?.sizes && opts.sizes.length > 0 && (
                <OptionRow label="Size">
                  <select className={SELECT} value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                    {opts.sizes.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </OptionRow>
              )}

              {opts?.materials && opts.materials.length > 0 && (
                <OptionRow label="Material">
                  <select className={SELECT} value={selectedMaterial} onChange={(e) => setSelectedMaterial(e.target.value)}>
                    {opts.materials.map((m) => <option key={m}>{m}</option>)}
                  </select>
                </OptionRow>
              )}

              {opts?.finishes && opts.finishes.length > 0 && (
                <OptionRow label="Finish">
                  <select className={SELECT} value={selectedFinish} onChange={(e) => setSelectedFinish(e.target.value)}>
                    {opts.finishes.map((f) => <option key={f}>{f}</option>)}
                  </select>
                </OptionRow>
              )}

              {opts?.printPositions && opts.printPositions.length > 0 && (
                <OptionRow label="Print position">
                  <select className={SELECT} value={selectedPrintPos} onChange={(e) => setSelectedPrintPos(e.target.value)}>
                    {opts.printPositions.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </OptionRow>
              )}

              {opts?.colors && opts.colors.length > 0 && (
                <OptionRow label="Colour">
                  <select className={SELECT} value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}>
                    {opts.colors.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </OptionRow>
              )}

              {opts?.variants && Object.entries(opts.variants).map(([key, values]) => (
                <OptionRow key={key} label={key}>
                  <select
                    className={SELECT}
                    value={selectedVariants[key] ?? ''}
                    onChange={(e) => setSelectedVariants((prev) => ({ ...prev, [key]: e.target.value }))}
                  >
                    {values.map((v) => <option key={v}>{v}</option>)}
                  </select>
                </OptionRow>
              ))}

              <div>
                <p className="text-[13px] font-semibold text-[#0D0C14] mb-2">Quantity</p>
                <div className="flex flex-wrap gap-2">
                  {opts?.quantities.map((q) => (
                    <button key={q} type="button" onClick={() => setQuantity(q)}
                      className={cn('h-10 min-w-[56px] px-3 rounded-full text-[13px] font-semibold border transition-all duration-300 active:scale-95',
                        quantity === q ? 'bg-[#0D0C14] text-white border-[#0D0C14]' : 'bg-white text-[#0D0C14] border-[#DCD8D0] hover:border-[#0D0C14]')}>
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Artwork */}
              <div className="pt-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[13px] font-semibold text-[#0D0C14]">Artwork</p>
                  <span className="text-[12px] text-[#5E5B6E]">Optional</span>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.ai,.psd,.png,.jpg,.jpeg,.svg,.eps"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) setDesignFileName(f.name); }}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-4 border-2 rounded-2xl text-sm font-medium transition-all duration-300',
                    designFileName
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                      : 'border-dashed border-[#CCC8C0] text-[#5E5B6E] hover:border-[#D4007E] hover:bg-[#D4007E]/[0.04]'
                  )}
                >
                  <Paperclip size={17} className={designFileName ? 'text-emerald-500' : 'text-[#D4007E]'} />
                  <span className="flex-1 text-left truncate">{designFileName || 'Add your artwork file'}</span>
                  {designFileName && <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />}
                </button>
                <p className="text-[12px] text-[#5E5B6E] mt-1.5">PDF, AI, PSD, PNG, JPG, SVG or EPS. You'll share the file with us in the chat.</p>
              </div>

              <div>
                <p className="text-[13px] font-semibold text-[#0D0C14] mb-2">Special instructions</p>
                <textarea
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  rows={2}
                  placeholder="e.g. Pantone 185 C for the logo, bleed already included"
                  className="w-full px-4 py-3 border border-[#DCD8D0] rounded-2xl text-sm text-[#0D0C14] placeholder:text-[#8A879A] outline-none focus:border-[#2D24B5] focus:ring-4 focus:ring-[#2D24B5]/10 transition-all resize-none"
                />
              </div>
            </div>

            {/* Summary */}
            <div className="mt-6 rounded-2xl overflow-hidden" style={{ background: '#0D0C14' }}>
              <div className="px-5 pt-5 pb-4 text-white">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-white/45">Quote summary</p>
                <motion.div layout className="mt-3 space-y-2">
                  {summaryRows.map(({ label, value }) => (
                    <motion.div layout key={label} className="flex items-start gap-3 text-[13px]">
                      <span className="w-28 flex-shrink-0 text-white/45">{label}</span>
                      <span className="font-medium leading-snug">{value}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
              <CmykBar height={3} />
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <button onClick={() => setShowModal(true)} className="btn btn-primary sm:flex-1">
                Request quote <ArrowRight size={16} />
              </button>
              <button onClick={() => navigate(`/category/${categorySlug}`)} className="btn btn-ghost">
                <ArrowLeft size={16} /> Back
              </button>
            </div>
            <p className="mt-3 text-[12px] text-[#5E5B6E] text-center">We usually reply within one business day.</p>
          </div>
        </Reveal>
      </div>

      {related.length > 0 && (
        <section className="max-w-[1320px] mx-auto px-5 md:px-12 pb-20 md:pb-28">
          <div className="flex items-end justify-between gap-6 mb-8">
            <h2 className="font-display text-[#0D0C14]" style={{ fontWeight: 600, fontSize: 'clamp(28px, 3.4vw, 44px)', lineHeight: 0.95, letterSpacing: '-0.03em' }}>
              More in {CATEGORY_VISUALS[category.slug].short.toLowerCase()}
            </h2>
            <Link to={`/category/${category.slug}`} className="hidden sm:inline-flex btn btn-ghost">View all <ArrowRight size={16} /></Link>
          </div>
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
            {related.map((p) => (
              <StaggerItem key={p.id}><ProductCard product={p} /></StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* ── Quote Request Modal ────────────────────────────────── */}
      <AnimatePresence>
      {showModal && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-3 sm:p-4"
          style={{ background: 'rgba(13,12,20,0.6)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={(e) => { if (e.target === e.currentTarget && !submitted) setShowModal(false); }}
        >
          <motion.div
            className="w-full max-w-md bg-white rounded-[24px] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
            initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <CmykBar height={4} />

            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-soft-separator/60">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest mb-0.5" style={{ color: '#14121F' }}>
                  {product.name}
                </p>
                <h2 className="text-lg font-semibold text-on-surface">Request a Quote</h2>
              </div>
              {!submitted && (
                <button
                  onClick={() => setShowModal(false)}
                  className="p-1.5 rounded-lg text-on-surface-variant/75 hover:text-primary hover:bg-surface-container transition-colors"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {submitted ? (
              /* Success state */
              <div className="px-6 py-10 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={28} className="text-emerald-500" />
                </div>
                <h3 className="text-xl font-semibold text-on-surface mb-2">Almost done</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-1">
                  We've opened {contactMethod === 'Email' ? 'your email app' : 'WhatsApp'} with your enquiry filled in. Press send there and our team will get back to you with a quotation.
                </p>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
                  Nothing opened?{' '}
                  <a href={whatsappLink(buildEnquiry())} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4" style={{ color: '#14121F' }}>WhatsApp us</a>
                  {' '}or call{' '}
                  <a href={PHONE_HREF} className="font-semibold underline underline-offset-4" style={{ color: '#14121F' }}>{BUSINESS.phoneDisplay}</a>.
                </p>
                <p className="text-xs text-on-surface-variant/75 mt-3 mb-7">
                  Expected response time: <span className="font-semibold text-on-surface-variant">within 1 business day</span>
                </p>
                <button
                  onClick={() => { setShowModal(false); setSubmitted(false); }}
                  className="h-10 px-6 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: '#14121F' }}
                >
                  Done
                </button>
              </div>
            ) : (
              /* Contact form */
              <form onSubmit={handleSubmitQuote} className="px-6 py-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                    Full Name <span style={{ color: '#D4007E' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Your name"
                    className={INPUT}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                    Company Name <span className="text-on-surface-variant/50 font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={contactCompany}
                    onChange={(e) => setContactCompany(e.target.value)}
                    placeholder="Your company"
                    className={INPUT}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                    Phone Number <span style={{ color: '#D4007E' }}>*</span>
                  </label>
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+91 ••••• •••••"
                    className={INPUT}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                    Email Address <span style={{ color: '#D4007E' }}>*</span>
                  </label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={INPUT}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                    Preferred Contact Method
                  </label>
                  <div className="flex gap-3">
                    {(['WhatsApp', 'Phone Call', 'Email'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setContactMethod(method)}
                        className={cn(
                          'flex-1 h-9 rounded-xl text-xs font-semibold border transition-all',
                          contactMethod === method
                            ? 'border-[#14121F] bg-[#14121F] text-white'
                            : 'border-soft-separator text-on-surface-variant hover:border-outline hover:bg-surface-container-low'
                        )}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Auto-included config summary */}
                <div className="rounded-xl bg-surface-container-low border border-soft-separator/60 px-4 py-3">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-on-surface-variant/75 mb-2">Your configuration</p>
                  <div className="space-y-1">
                    {summaryRows.map(({ label, value }) => (
                      <div key={label} className="flex gap-2 text-xs text-on-surface-variant">
                        <span className="text-on-surface-variant/75 w-24 flex-shrink-0">{label}</span>
                        <span className="font-medium truncate">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {formError && (
                  <p className="text-xs font-medium" style={{ color: '#D4007E' }}>{formError}</p>
                )}

                <button
                  type="submit"
                  className="w-full h-11 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                  style={{ background: '#D4007E' }}
                >
                  <Send size={15} />
                  {contactMethod === 'Email' ? 'Send by Email' : 'Send on WhatsApp'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}

function OptionRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[13px] font-semibold text-[#0D0C14] mb-2 capitalize">{label}</span>
      {children}
    </label>
  );
}
