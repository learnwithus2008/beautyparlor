import { useSearchParams } from 'react-router-dom';
import { Clock, MapPin, Phone } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { AppointmentForm } from '../components/forms/AppointmentForm';
import { businessConfig } from '../config/business';

export default function Appointment() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? '';

  return (
    <>
      <SEO
        title="Request an Appointment | Glory Beauty Studio, Balanagar"
        description="Request an appointment enquiry at Glory Beauty Studio in Balanagar, Hyderabad. Choose your service, preferred date, and time window."
        path="/appointment"
      />

      <section className="bg-ivory paper-tint pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-border-soft">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <p className="eyebrow inline-flex items-center gap-3">
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            <span>Appointment Request</span>
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
          </p>
          <h1 className="heading-hero mt-5 text-ink">
            Make time for <em className="italic font-normal text-burgundy">yourself</em>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15.5px] sm:text-lg leading-relaxed text-muted">
            Select a service and preferred visit window below. Please note that
            submitting an enquiry does not automatically confirm a booking—Glory Beauty
            Studio confirms all appointments directly.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <AppointmentForm initialService={initialService} />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl border border-border-soft bg-blush-bg p-6 sm:p-7 space-y-5">
                <h2 className="font-serif text-2xl text-ink">Before You Visit</h2>

                <div className="space-y-4 text-sm text-muted">
                  <p className="flex items-start gap-3">
                    <Phone className="h-4 w-4 mt-1 text-burgundy shrink-0" aria-hidden="true" />
                    <span>
                      For same-day availability or urgent bookings, call{' '}
                      <a
                        href={businessConfig.phone.href}
                        className="font-semibold text-burgundy hover:underline underline-offset-4"
                      >
                        {businessConfig.phone.display}
                      </a>
                      .
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock className="h-4 w-4 mt-1 text-burgundy shrink-0" aria-hidden="true" />
                    <span>
                      <strong className="text-ink">Listed Hours:</strong>{' '}
                      {businessConfig.openingHours.summary}. {businessConfig.openingHours.sundayNote}
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 mt-1 text-burgundy shrink-0" aria-hidden="true" />
                    <span>{businessConfig.address.full}</span>
                  </p>
                </div>

                <div className="border-t border-champagne/40 pt-4 text-xs leading-relaxed text-muted">
                  Pricing, service duration, and optional categories (bridal makeup,
                  manicure, pedicure, waxing) are confirmed directly by the studio.
                </div>
              </div>

              <div className="rounded-3xl border border-border-soft bg-surface overflow-hidden">
                <img
                  src="/images/studio-interior.jpg"
                  alt="Illustrative warm boutique beauty studio interior concept"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <p className="px-5 py-3 text-[11.5px] text-muted">
                  Illustrative demo imagery — not an actual studio photograph.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
