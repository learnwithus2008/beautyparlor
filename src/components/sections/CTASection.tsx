import { Link } from 'react-router-dom';
import { CalendarDays, Phone } from 'lucide-react';
import { businessConfig } from '../../config/business';

interface CTASectionProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
}

export function CTASection({
  heading = 'Your next beauty moment awaits.',
  description = 'Plan your next visit to Glory Beauty Studio in Balanagar.',
  buttonLabel = 'Request an Appointment',
}: CTASectionProps) {
  return (
    <section
      aria-label="Request an appointment"
      className="relative overflow-hidden bg-burgundy text-ivory py-20 sm:py-24"
    >
      {/* Subtle decorative champagne circles */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full border border-champagne/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full border border-dusty-rose/18"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <p className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-dusty-rose">
          <span className="hidden min-[380px]:inline-block h-px w-6 sm:w-8 bg-champagne" aria-hidden="true" />
          <span>{businessConfig.shortArea}</span>
          <span className="hidden min-[380px]:inline-block h-px w-6 sm:w-8 bg-champagne" aria-hidden="true" />
        </p>

        <h2 className="heading-section mt-5 text-ivory">{heading}</h2>

        <p className="mx-auto mt-4 max-w-xl text-[15.5px] sm:text-lg leading-relaxed text-ivory/85">
          {description}
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link to="/appointment" className="btn-ivory w-full sm:w-auto">
            <CalendarDays className="h-4 w-4 text-burgundy" aria-hidden="true" />
            {buttonLabel}
          </Link>
          <a
            href={businessConfig.phone.href}
            className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-ivory/45 px-7 py-3 text-[14px] font-medium text-ivory hover:bg-ivory/10 transition-colors"
          >
            <Phone className="h-4 w-4 text-champagne" aria-hidden="true" />
            Call {businessConfig.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
