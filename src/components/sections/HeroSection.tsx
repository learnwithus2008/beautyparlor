import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CalendarDays, MapPin, Star } from 'lucide-react';
import { businessConfig } from '../../config/business';
import { EDITORIAL_EASE } from '../../lib/motion';

export function HeroSection() {
  const { googleReviews } = businessConfig;

  return (
    <section
      aria-label="Welcome to Glory Beauty Studio"
      className="relative overflow-hidden bg-ivory paper-tint pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      {/* Subtle botanical champagne line motif */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full border border-champagne/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 right-[44%] hidden lg:block h-44 w-44 rounded-full border border-dusty-rose/60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial copy column (~45%) */}
          <div className="lg:col-span-5 xl:col-span-5 order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="eyebrow inline-flex flex-wrap items-center gap-2 sm:gap-3"
            >
              <span
                className="hidden min-[380px]:inline-block h-px w-6 sm:w-8 bg-champagne shrink-0"
                aria-hidden="true"
              />
              <span>Your Neighbourhood Beauty Studio</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
              className="heading-hero mt-5 text-ink"
            >
              <em className="italic font-normal text-burgundy">Beauty</em> begins
              <br />
              with you.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-md text-[15.5px] sm:text-[17px] leading-[1.72] text-muted"
            >
              Discover beauty and grooming experiences at Glory Beauty Studio in
              Balanagar, Hyderabad. Whether it&apos;s everyday care or a fresh new
              look, make time for yourself.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5"
            >
              <Link to="/appointment" className="btn-primary">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Book an Appointment
              </Link>
              <Link to="/services" className="btn-secondary">
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-border-soft pt-5 text-[13px] text-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
                Raju Colony, Balanagar
              </span>
              {googleReviews.showSnapshot && (
                <a
                  href={businessConfig.maps.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink hover:text-burgundy transition-colors"
                >
                  <Star
                    className="h-3.5 w-3.5 fill-champagne text-champagne"
                    aria-hidden="true"
                  />
                  <span className="font-semibold">
                    {googleReviews.rating.toFixed(1)}/{googleReviews.maxRating}
                  </span>
                  <span className="text-muted">
                    ({googleReviews.reviewCount} Google reviews*)
                  </span>
                </a>
              )}
            </motion.div>
          </div>

          {/* Right arched portrait frame (~55%) */}
          <div className="lg:col-span-7 xl:col-span-7 order-1 lg:order-2 flex justify-center lg:justify-end px-2 sm:px-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.975 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-[440px] sm:max-w-[500px] lg:max-w-[540px]"
            >
              {/* Decorative offset champagne gold arch outline */}
              <div
                className="pointer-events-none absolute -top-2 -right-2 bottom-3 left-3 sm:-top-3.5 sm:-right-3.5 sm:bottom-4 sm:left-4 arch-frame border border-champagne/65"
                aria-hidden="true"
              />
              {/* Soft dusty-rose backing tint */}
              <div
                className="pointer-events-none absolute -bottom-2 -left-2 top-4 right-4 sm:-bottom-3 sm:-left-3 sm:top-6 sm:right-6 arch-frame bg-dusty-rose/45"
                aria-hidden="true"
              />

              <figure className="relative arch-frame overflow-hidden bg-blush-bg shadow-[0_26px_60px_-28px_rgba(45,34,38,0.28)] aspect-[3/4]">
                <img
                  src="/images/hero-portrait.jpg"
                  alt="Warm natural beauty portrait representing Glory Beauty Studio editorial style (illustrative demo imagery)"
                  width={900}
                  height={1200}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <figcaption className="absolute bottom-3 right-3 rounded-full bg-ivory/88 px-3 py-1 text-[10.5px] font-medium text-muted backdrop-blur-sm">
                  Illustrative demo imagery
                </figcaption>
              </figure>

              {/* Subtle floating studio note badge (no fake awards) */}
              <div className="hidden sm:flex absolute -left-8 bottom-14 flex-col rounded-2xl border border-border-soft bg-surface/96 px-5 py-3.5 shadow-[0_18px_40px_-20px_rgba(45,34,38,0.22)] backdrop-blur-sm">
                <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.18em] text-burgundy">
                  Listed Hours
                </span>
                <span className="mt-1 font-serif text-xl text-ink leading-tight">
                  Mon – Sat
                </span>
                <span className="text-xs text-muted">11:00 AM – 9:30 PM</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
