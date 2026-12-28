import { ExternalLink, MapPin, Star } from 'lucide-react';
import { businessConfig } from '../../config/business';

export function TrustIndicators() {
  const { googleReviews, maps, openingHours } = businessConfig;

  if (!googleReviews.showSnapshot) {
    return null;
  }

  return (
    <section
      aria-label="Google listing snapshot"
      className="bg-blush-bg border-y border-border-soft"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-6 sm:py-7">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:divide-x md:divide-champagne/40 items-center">
          {/* Google Rating Snapshot */}
          <div className="flex items-center justify-center md:justify-start gap-4 md:pr-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface border border-champagne/45 text-burgundy">
              <Star
                className="h-5 w-5 fill-champagne text-champagne"
                aria-hidden="true"
              />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl font-medium leading-none text-ink">
                  {googleReviews.rating.toFixed(1)}
                </span>
                <span className="text-xs font-medium text-muted">
                  / {googleReviews.maxRating} on Google
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">
                Based on {googleReviews.reviewCount} listed reviews ({googleReviews.verificationNote.toLowerCase()})
              </p>
            </div>
          </div>

          {/* Neighbourhood Location */}
          <div className="flex items-center justify-center gap-3 md:px-6 text-center md:text-left">
            <MapPin className="h-4.5 w-4.5 text-burgundy shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-ink">Raju Colony, Balanagar</p>
              <p className="text-xs text-muted">{openingHours.shortSummary}</p>
            </div>
          </div>

          {/* Source verification link */}
          <div className="flex items-center justify-center md:justify-end md:pl-6">
            <a
              href={maps.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-burgundy/40 bg-surface px-5 py-2 text-[13px] font-medium text-burgundy hover:bg-burgundy hover:text-ivory transition-colors"
            >
              <span>View Google Business Profile</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
