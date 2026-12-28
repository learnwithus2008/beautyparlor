import { Star } from 'lucide-react';
import type { VerifiedReview } from '../../types';

interface ReviewCardProps {
  review: VerifiedReview;
}

/**
 * Renders ONLY genuine, owner-approved customer review records.
 */
export function ReviewCard({ review }: ReviewCardProps) {
  if (!review.approvedByOwner) return null;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border-soft bg-surface p-7 shadow-[0_14px_34px_-24px_rgba(45,34,38,0.16)]">
      <div
        className="flex items-center gap-1"
        aria-label={`Rated ${review.rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < review.rating
                ? 'fill-champagne text-champagne'
                : 'text-border-soft'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>

      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">
        &ldquo;{review.text}&rdquo;
      </blockquote>

      <footer className="mt-5 flex items-center justify-between border-t border-border-soft/80 pt-4 text-xs text-muted">
        <span className="font-semibold text-ink">{review.reviewerName}</span>
        <span>
          {review.source} · {review.dateLabel}
        </span>
      </footer>
    </article>
  );
}
