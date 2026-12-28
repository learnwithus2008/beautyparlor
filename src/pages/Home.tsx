import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CalendarHeart,
  HeartHandshake,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { SectionHeading } from '../components/common/SectionHeading';
import { HeroSection } from '../components/sections/HeroSection';
import { TrustIndicators } from '../components/sections/TrustIndicators';
import { ServiceGrid } from '../components/sections/ServiceGrid';
import { AboutSection } from '../components/sections/AboutSection';
import { FeatureCard } from '../components/sections/FeatureCard';
import { GalleryGrid } from '../components/sections/GalleryGrid';
import { ReviewSummary } from '../components/sections/ReviewSummary';
import { ReviewCard } from '../components/sections/ReviewCard';
import { AppointmentProcess } from '../components/sections/AppointmentProcess';
import { FAQAccordion } from '../components/sections/FAQAccordion';
import { CTASection } from '../components/sections/CTASection';
import { confirmedServices, proposedServices } from '../data/services';
import { enabledGalleryItems } from '../data/gallery';
import { verifiedReviews } from '../data/reviews';
import { faqItems } from '../data/faqs';
import { fadeUpVariants, viewportOnce } from '../lib/motion';

const whyChooseFeatures = [
  {
    icon: HeartHandshake,
    title: 'Personal Attention',
    description:
      'A calm neighbourhood setting focused on listening to what you prefer for everyday grooming.',
  },
  {
    icon: Sparkles,
    title: 'Everyday Beauty',
    description:
      'Practical hair care enquiries, facial clean-ups, and eyebrow grooming made for regular routines.',
  },
  {
    icon: MapPin,
    title: 'Convenient Location',
    description:
      'Easy to reach in Raju Colony, Balanagar—opposite Balaji Medical, Ashish Mobile inside.',
  },
  {
    icon: CalendarHeart,
    title: 'Easy Appointment Enquiries',
    description:
      'Call directly or send a preferred visit request before heading over to the studio.',
  },
];

export default function Home() {
  const approvedReviews = verifiedReviews.filter((r) => r.approvedByOwner);
  const galleryPreview = enabledGalleryItems.slice(0, 5);

  return (
    <>
      <SEO
        title="Glory Beauty Studio | Beauty Salon in Balanagar, Hyderabad"
        description="Visit Glory Beauty Studio in Balanagar, Hyderabad. Explore beauty, hair and grooming services, check studio timings and request your next appointment."
        path="/"
        includeLocalBusinessSchema
      />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trust Indicators (configurable Google snapshot) */}
      <TrustIndicators />

      {/* 3. Services Section */}
      <section aria-labelledby="services-heading" className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Our Services"
              title={
                <span id="services-heading">
                  A little care. A <em className="italic font-normal text-burgundy">beautiful</em>{' '}
                  difference.
                </span>
              }
              description="Start with our publicly listed everyday service categories. Pricing and durations are shared directly by the studio upon enquiry."
            />
            <Link to="/services" className="btn-secondary shrink-0 self-start md:self-auto">
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12"
          >
            <ServiceGrid services={confirmedServices} columns={3} />
          </motion.div>

          {/* Clearly labelled proposed-services preview */}
          <div className="mt-14 rounded-2xl sm:rounded-3xl border border-champagne/45 bg-blush-bg/60 p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="eyebrow">Proposed Services Preview — Pending Owner Confirmation</p>
                <h3 className="mt-2.5 font-serif text-2xl sm:text-3xl text-ink">
                  Additional categories ready to enable once confirmed
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  These optional categories are included solely as proposal placeholders
                  and are <strong className="font-semibold text-ink">not currently confirmed offerings</strong>.
                  Please call the studio to check availability.
                </p>
              </div>
              <Link to="/services#proposed" className="btn-secondary shrink-0 self-start lg:self-auto">
                Review Proposal List
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {proposedServices.map((item) => (
                <span
                  key={item.id}
                  className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface px-4 py-2 text-[13px] font-medium text-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-champagne" aria-hidden="true" />
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. About Section */}
      <AboutSection showCta />

      {/* 5. Why Choose Us */}
      <section aria-labelledby="why-heading" className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Why Visit Us"
            title={
              <span id="why-heading">
                Thoughtful care, right in your <em className="italic font-normal text-burgundy">neighbourhood</em>.
              </span>
            }
            description="No loud franchise rush—just approachable everyday grooming in Balanagar."
            align="center"
          />

          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {whyChooseFeatures.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. Gallery Section */}
      <section
        aria-labelledby="gallery-heading"
        className="bg-blush-bg py-20 sm:py-24 border-y border-border-soft"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Gallery Preview"
              title={
                <span id="gallery-heading">
                  Beauty in every <em className="italic font-normal text-burgundy">detail</em>.
                </span>
              }
              description="Moodboard preview using illustrative editorial imagery. Replaceable directly with genuine Glory Beauty Studio photographs upon approval."
            />
            <Link to="/gallery" className="btn-secondary shrink-0 self-start md:self-auto">
              Open Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12">
            <GalleryGrid items={galleryPreview} columns="preview" />
          </div>
        </div>
      </section>

      {/* 7. Reviews Section */}
      <section aria-labelledby="reviews-heading" className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Customer Feedback"
            title={
              <span id="reviews-heading">
                Kind words from our <em className="italic font-normal text-burgundy">customers</em>.
              </span>
            }
            description="We showcase only verified public rating information and genuine owner-approved reviews."
            align="center"
          />

          <div className="mt-12">
            <ReviewSummary />
          </div>

          {approvedReviews.length > 0 && (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {approvedReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}

          <div className="mt-8 text-center">
            <Link
              to="/reviews"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-burgundy hover:text-burgundy-hover underline-offset-4 hover:underline"
            >
              Visit our Reviews page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Appointment Process */}
      <AppointmentProcess />

      {/* 9. FAQ Section */}
      <section aria-labelledby="faq-heading" className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Good to Know"
            title={
              <span id="faq-heading">
                Frequently asked <em className="italic font-normal text-burgundy">questions</em>.
              </span>
            }
            description="Quick answers about visiting Glory Beauty Studio in Balanagar."
            align="center"
          />

          <div className="mt-12">
            <FAQAccordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* 10. Final CTA */}
      <CTASection />
    </>
  );
}
