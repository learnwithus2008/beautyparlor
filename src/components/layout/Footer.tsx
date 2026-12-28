import { Link } from 'react-router-dom';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { businessConfig, navigationItems } from '../../config/business';
import { BrandLogo } from '../common/BrandLogo';
import { MapEmbed } from '../common/MapEmbed';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ivory pt-16 pb-24 lg:pb-12 border-t border-champagne/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 pb-12 border-b border-ivory/15">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block" aria-label="Glory Beauty Studio Home">
              <BrandLogo variant="horizontal" tone="light" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ivory/80">
              {businessConfig.primaryTagline} A warm neighbourhood beauty studio in{' '}
              {businessConfig.shortArea}, offering everyday grooming care with personal
              attention.
            </p>
            <div className="pt-1">
              <a
                href={businessConfig.maps.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ivory text-[13px] px-5 py-2.5"
              >
                <MapPin className="h-4 w-4 text-burgundy" aria-hidden="true" />
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl text-ivory tracking-wide">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {navigationItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[36px] items-center text-sm text-ivory/78 hover:text-dusty-rose transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/appointment"
                  className="inline-flex min-h-[36px] items-center text-sm text-dusty-rose hover:text-ivory transition-colors font-medium"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-xl text-ivory tracking-wide">Visit &amp; Call</h3>
            <address className="not-italic space-y-3.5 text-sm leading-relaxed text-ivory/80">
              <p className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1 text-champagne shrink-0" aria-hidden="true" />
                <span>{businessConfig.address.full}</span>
              </p>
              <a
                href={businessConfig.phone.href}
                className="flex min-h-[40px] items-center gap-3 text-ivory font-medium hover:text-dusty-rose transition-colors"
              >
                <Phone className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
                <span>{businessConfig.phone.display}</span>
              </a>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-1 text-champagne shrink-0" aria-hidden="true" />
                <div>
                  <p>{businessConfig.openingHours.summary}</p>
                  <p className="text-xs text-ivory/65 mt-0.5">
                    {businessConfig.openingHours.sundayNote}
                  </p>
                </div>
              </div>
            </address>
          </div>

          {/* Embedded map preview */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-xl text-ivory tracking-wide mb-4">Find Us</h3>
            <MapEmbed heightClass="h-[190px]" compact />
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/70">
          <p>
            © {year} {businessConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {businessConfig.integrations.demoMode && (
              <span className="rounded-full border border-champagne/40 px-3 py-1 text-[11px] text-dusty-rose">
                Client Proposal Demo
              </span>
            )}
            <Link
              to="/privacy-policy"
              className="hover:text-ivory underline-offset-4 hover:underline transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
