import { ExternalLink, Star } from 'lucide-react';
import { businessConfig } from '../../config/business';

export function ReviewSummary() {
  const { googleReviews, maps } = businessConfig;

  return (
    <div className="mx-auto max-w-3xl rounded-2xl sm:rounded-3xl border border-champagne/45 bg-surface px-4 py-8 min-[375px]:px-6 sm:px-12 sm:py-12 text-center shadow-[0_24px_50px_-30px_rgba(112,47,69,0.2)]">
      {googleReviews.showSnapshot ? (
        <>
          <p className="eyebrow">Public Google Listing Snapshot</p>

          <div className="mt-5 flex items-center justify-center gap-1.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className="h-5 w-5 fill-champagne text-champagne"
              />
            ))}
          </div>

          <p className="mt-4 font-serif text-5xl sm:text-6xl font-medium text-ink leading-none">
            {googleReviews.rating.toFixed(1)}
            <span className="text-2xl sm:text-3xl text-muted">
              {' '}
              / {googleReviews.maxRating}
            </span>
          </p>

          <p className="mt-3 text-sm sm:text-base text-muted">
            Based on{' '}
            <strong className="font-semibold text-ink">
              {googleReviews.reviewCount} listed Google reviews
            </strong>
            . Individual review quotes are intentionally not reproduced here until
            approved by the studio owner.
          </p>
        </>
      ) : (
        <p className="text-base text-muted">
          Read genuine visitor experiences directly on Glory Beauty Studio&apos;s
          official Google Business Profile.
        </p>
      )}

      <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
        <a
          href={maps.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <span>Read Google Reviews</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <p className="mt-5 text-[11.5px] text-muted">
        Source: Google Maps listing · {googleReviews.verificationDate}
      </p>
    </div>
  );
}
