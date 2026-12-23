import { QuoteBand } from '@/components/brand/quote-band';
import { ProductMockup } from '@/components/mockups/product-mockup';

const FACTS = [
  { value: '2014',    label: 'Started in Bengaluru' },
  { value: '500+',    label: 'Businesses served' },
  { value: '50,000+', label: 'Orders delivered' },
];

const STORY = [
  'We started as a small print shop in Bengaluru with a single offset machine and an obsession with quality. Every job taught us something new: about materials, colour science, and what it means to represent a brand in print.',
  'Today we run a full-service print and branding facility serving companies across India, from first-time founders to enterprise teams running multi-location rollouts.',
  'What hasn’t changed is our standard. We still treat every order as if it were our own brand on the line.',
];

const PROCESS = [
  { title: 'Brief and design',    desc: 'Share your requirements and artwork. We review the files and clarify every specification.', slug: 'posters',        ground: '#dca87c' },
  { title: 'Material selection',  desc: 'We recommend the substrate, finish and technique that match your goal and budget.',         slug: 'files-folders',  ground: '#a9c0b8' },
  { title: 'Printing',            desc: 'Your job runs with colour-managed output and tight tolerances.',                            slug: 'vinyl-printing', ground: '#efcfa9' },
  { title: 'Checks and delivery', desc: 'Every piece is inspected before it leaves our facility.',                                   slug: 'envelopes',      ground: '#ef6a5b' },
];

export default function AboutPage() {
  return (
    <div>
      <header className="overflow-hidden bg-primary text-white">
        <div className="wrap grid lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="flex flex-col justify-center py-14 md:py-24">
            <h1 className="display-xl">
              Precision print. <em className="text-accent">Powerful</em> brands.
            </h1>
            <p className="mt-7 max-w-[48ch] text-[18px] leading-relaxed text-white/85 md:text-[20px]">
              Bhoomika Digital was built on one belief: great print changes how a business is perceived.
              Every card, board and banner we produce is a statement of your brand’s ambition.
            </p>
          </div>
          <img
            src="/images/large-format-printer.webp"
            alt="A large-format printer producing a colourful poster in a workshop"
            className="-mx-[clamp(20px,4.5vw,64px)] aspect-[4/3] w-[calc(100%+2*clamp(20px,4.5vw,64px))] max-w-none object-cover lg:mx-0 lg:aspect-auto lg:h-full lg:max-h-[720px] lg:w-full"
          />
        </div>
      </header>

      <section className="wrap grid gap-14 py-16 md:py-28 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <dl className="grid grid-cols-2 gap-8 self-start lg:grid-cols-1">
          {FACTS.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[16px] text-on-surface-variant">{f.label}</dt>
              <dd className="display-lg text-primary">{f.value}</dd>
            </div>
          ))}
        </dl>
        <div>
          <h2 className="display-lg">From a single machine to a full print house.</h2>
          <div className="mt-8 max-w-[62ch] space-y-5 text-[18px] leading-[1.7] text-on-surface-variant">
            {STORY.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="bg-secondary text-white">
        <figure className="wrap py-16 md:py-28">
          <blockquote className="max-w-[1050px]">
            <p className="display-lg">Print is not just paper and ink. It is the first physical handshake between a brand and its customer.</p>
            <p className="mt-8 max-w-[60ch] text-[18px] leading-relaxed text-white/85">
              When I started this company, I had one printing machine and one principle: no job leaves our facility unless it is
              something I would be proud to hand to my own client.
            </p>
          </blockquote>
          {/* Add the founder's name and photo here once confirmed. */}
          <figcaption className="mt-6 text-[17px] font-semibold">Founder, Bhoomika Digital</figcaption>
        </figure>
      </section>

      <section className="wrap py-16 md:py-28">
        <h2 className="display-lg">From brief to delivery</h2>
        <ol className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <li key={p.title}>
              <div className="overflow-hidden rounded-lg" style={{ background: p.ground }}>
                <ProductMockup slug={p.slug} className="aspect-[4/3] w-full" />
              </div>
              <h3 className="display-md mt-5">{i + 1}. {p.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-on-surface-variant">{p.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <QuoteBand title="Put us to work." />
    </div>
  );
}
