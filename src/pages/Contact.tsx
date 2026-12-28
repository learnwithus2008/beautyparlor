import { Link } from 'react-router-dom';
import { CalendarDays, Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { MapEmbed } from '../components/common/MapEmbed';
import { ContactForm } from '../components/forms/ContactForm';
import { CTASection } from '../components/sections/CTASection';
import { buildWhatsAppUrl, businessConfig } from '../config/business';

export default function Contact() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      <SEO
        title="Contact & Location | Glory Beauty Studio, Balanagar Hyderabad"
        description="Find Glory Beauty Studio at 6-94, Raju Colony, Balanagar, Hyderabad. Call +91 90103 83822, check listed opening hours, or view directions on Google Maps."
        path="/contact"
        includeLocalBusinessSchema
      />

      <section className="bg-ivory paper-tint pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-border-soft">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <p className="eyebrow inline-flex items-center gap-3">
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            <span>Visit &amp; Connect</span>
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
          </p>
          <h1 className="heading-hero mt-5 text-ink">
            Find your way to <em className="italic font-normal text-burgundy">Glory</em>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15.5px] sm:text-lg leading-relaxed text-muted">
            Located in Raju Colony, Balanagar—opposite Balaji Medical, Ashish Mobile
            inside. Call ahead for service details, pricing, or Sunday timings.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left column: Studio contact details & map */}
            <div className="lg:col-span-6 space-y-8">
              <div className="rounded-3xl border border-border-soft bg-surface p-6 sm:p-8 space-y-6">
                <h2 className="font-serif text-3xl text-ink">Studio Details</h2>

                <div className="space-y-5 text-[15px]">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush-bg text-burgundy">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Studio Address
                      </p>
                      <p className="mt-1 leading-relaxed text-ink">
                        {businessConfig.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush-bg text-burgundy">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Phone
                      </p>
                      <a
                        href={businessConfig.phone.href}
                        className="mt-1 inline-flex min-h-[36px] items-center text-lg font-semibold text-burgundy hover:text-burgundy-hover transition-colors"
                      >
                        {businessConfig.phone.display}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush-bg text-burgundy">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Listed Opening Hours
                      </p>
                      <ul className="mt-2 divide-y divide-border-soft/70 text-sm">
                        {businessConfig.openingHours.rows.map((row) => (
                          <li
                            key={row.days}
                            className="flex flex-wrap items-center justify-between gap-2 py-2"
                          >
                            <span className="font-medium text-ink">{row.days}</span>
                            <span
                              className={
                                row.status === 'unconfirmed'
                                  ? 'text-burgundy font-medium'
                                  : 'text-muted'
                              }
                            >
                              {row.hours}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-border-soft pt-5">
                  <a href={businessConfig.phone.href} className="btn-primary text-[13px]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call Studio
                  </a>
                  <a
                    href={businessConfig.maps.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-[13px]"
                  >
                    Get Directions
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-[13px]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>

              <MapEmbed heightClass="h-[340px]" />
            </div>

            {/* Right column: Enquiry form & appointment shortcut */}
            <div className="lg:col-span-6 space-y-6">
              <ContactForm />

              <div className="rounded-2xl border border-champagne/45 bg-blush-bg/70 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-ink">
                    Ready to request a visit?
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Use the appointment form to pick a service, date, and time window.
                  </p>
                </div>
                <Link to="/appointment" className="btn-primary shrink-0 text-[13px]">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
