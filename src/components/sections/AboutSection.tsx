import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { fadeUpVariants, viewportOnce } from '../../lib/motion';

interface AboutSectionProps {
  showCta?: boolean;
  compact?: boolean;
}

export function AboutSection({ showCta = true, compact = false }: AboutSectionProps) {
  return (
    <section
      aria-labelledby="about-heading"
      className={`${compact ? 'py-16 sm:py-20' : 'py-20 sm:py-24 lg:py-28'} bg-blush-bg`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Studio editorial photograph */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[500px] lg:max-w-none px-2 sm:px-0">
              <div
                className="pointer-events-none absolute -top-2 left-0 right-4 bottom-4 sm:-top-3.5 sm:-left-3.5 sm:right-6 sm:bottom-6 arch-frame border border-champagne/65"
                aria-hidden="true"
              />
              <figure className="relative overflow-hidden rounded-2xl border border-border-soft bg-surface shadow-[0_24px_54px_-26px_rgba(45,34,38,0.22)] aspect-[4/5] sm:aspect-[4/4.6]">
                <img
                  src="/images/studio-interior.jpg"
                  alt="Warm minimalist beauty studio corner placeholder with arched gold mirror, cream chair, and daylight"
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={1125}
                  className="h-full w-full object-cover"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-ivory/90 px-3 py-1 text-[10.5px] font-medium text-muted backdrop-blur-sm">
                  Illustrative studio concept imagery
                </figcaption>
              </figure>
            </div>
          </motion.div>

          {/* Copy column */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-6 lg:pl-4"
          >
            <p className="eyebrow inline-flex items-center gap-3">
              <span className="h-px w-8 bg-champagne" aria-hidden="true" />
              <span>About Our Studio</span>
            </p>

            <h2 id="about-heading" className="heading-section mt-4 text-ink">
              Your <em className="italic font-normal text-burgundy">beauty</em>. Your{' '}
              <em className="italic font-normal text-burgundy">confidence</em>. Your
              moment.
            </h2>

            <p className="mt-6 text-[15.5px] sm:text-[17px] leading-[1.75] text-muted">
              Located in Raju Colony, Balanagar, Glory Beauty Studio is a
              neighbourhood beauty destination where you can explore your everyday
              grooming needs.
            </p>

            <p className="mt-4 text-[15px] leading-[1.75] text-muted">
              Designed around calm care rather than rushed routines, our studio
              focuses on approachable beauty essentials—giving you a welcoming space
              close to home in Hyderabad to unwind, refresh, and step out feeling
              like yourself.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-6 border-t border-champagne/40 pt-6 max-w-md">
              <div>
                <p className="font-serif text-2xl text-burgundy">Raju Colony</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
                  Balanagar, Hyderabad
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-burgundy">Mon – Sat</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
                  11:00 AM – 9:30 PM
                </p>
              </div>
            </div>

            {showCta && (
              <div className="mt-8">
                <Link to="/about" className="btn-secondary">
                  About Our Studio
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
