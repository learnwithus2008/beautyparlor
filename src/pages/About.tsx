import { HeartHandshake, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { SectionHeading } from '../components/common/SectionHeading';
import { AboutSection } from '../components/sections/AboutSection';
import { FeatureCard } from '../components/sections/FeatureCard';
import { CTASection } from '../components/sections/CTASection';
import { businessConfig } from '../config/business';

const principles = [
  {
    icon: Sparkles,
    title: 'Understated Elegance',
    description:
      'Beauty should feel natural, comfortable, and authentic to you—never rushed or overly complicated.',
  },
  {
    icon: HeartHandshake,
    title: 'Warm Neighbourhood Care',
    description:
      'Positioned as an approachable Balanagar beauty destination rather than an intimidating luxury franchise.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Communication',
    description:
      'We publish only verified studio details and direct visitors to confirm timings, pricing, and availability personally.',
  },
  {
    icon: MapPin,
    title: 'Close to Home',
    description:
      'Conveniently situated in Raju Colony, Balanagar, opposite Balaji Medical (Ashish Mobile inside).',
  },
];

export default function About() {
  const showTeam =
    businessConfig.team.enabled && businessConfig.team.members.length > 0;

  return (
    <>
      <SEO
        title="About Us | Glory Beauty Studio, Balanagar Hyderabad"
        description="Learn more about Glory Beauty Studio in Raju Colony, Balanagar, Hyderabad—a welcoming neighbourhood beauty studio built around everyday care."
        path="/about"
      />

      {/* Page hero */}
      <section className="bg-ivory paper-tint pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-border-soft">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <p className="eyebrow inline-flex items-center gap-3">
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            <span>About Glory Beauty Studio</span>
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
          </p>
          <h1 className="heading-hero mt-5 text-ink">
            Calm, personal <em className="italic font-normal text-burgundy">beauty</em> in
            Balanagar.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[16px] sm:text-lg leading-relaxed text-muted">
            Glory Beauty Studio is a neighbourhood beauty salon in Raju Colony,
            Hyderabad, dedicated to making everyday grooming feel relaxed, welcoming,
            and effortless.
          </p>
        </div>
      </section>

      {/* Main editorial studio section */}
      <AboutSection showCta={false} compact />

      {/* Brand philosophy */}
      <section aria-labelledby="philosophy-heading" className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Our Philosophy"
            title={
              <span id="philosophy-heading">
                Your beauty. Your <em className="italic font-normal text-burgundy">confidence</em>.
                Your moment.
              </span>
            }
            description="Every detail of the studio experience is guided by simplicity, comfort, and approachable personal attention."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => (
              <FeatureCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Studio mood imagery strip */}
      <section className="bg-blush-bg py-16 sm:py-20 border-y border-border-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <figure className="overflow-hidden rounded-2xl border border-border-soft bg-surface">
              <img
                src="/images/gallery-skincare.jpg"
                alt="Illustrative warm linen and ceramic skin care still life"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-4 py-3 text-xs text-muted">
                Illustrative demo imagery — warm linen &amp; quiet ritual textures.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-border-soft bg-surface">
              <img
                src="/images/service-facial.jpg"
                alt="Illustrative serene facial clean-up ambience"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-4 py-3 text-xs text-muted">
                Illustrative demo imagery — calm everyday grooming moments.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-border-soft bg-surface">
              <img
                src="/images/service-hair.jpg"
                alt="Illustrative healthy wavy hair care detail"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-4 py-3 text-xs text-muted">
                Illustrative demo imagery — gentle care for natural hair texture.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Configurable Team section (hidden until owner provides approved details) */}
      {showTeam && (
        <section className="bg-ivory py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <SectionHeading
              eyebrow="The Studio Team"
              title="Meet the people behind your visit."
              align="center"
            />
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessConfig.team.members.map((member) => (
                <article
                  key={member.id}
                  className="rounded-2xl border border-border-soft bg-surface p-6 text-center"
                >
                  <h3 className="font-serif text-2xl text-ink">{member.name}</h3>
                  <p className="text-xs uppercase tracking-[0.14em] text-burgundy mt-1">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm text-muted">{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        heading="Visit us in Raju Colony, Balanagar."
        description="Plan your next everyday beauty or grooming visit with Glory Beauty Studio."
      />
    </>
  );
}
