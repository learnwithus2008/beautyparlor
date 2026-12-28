import { ExternalLink, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { ReviewSummary } from '../components/sections/ReviewSummary';
import { ReviewCard } from '../components/sections/ReviewCard';
import { CTASection } from '../components/sections/CTASection';
import { verifiedReviews } from '../data/reviews';
import { businessConfig } from '../config/business';

export default function Reviews() {
  const approvedReviews = verifiedReviews.filter((r) => r.approvedByOwner);

  return (
    <>
      <SEO
        title="Customer Reviews | Glory Beauty Studio, Balanagar Hyderabad"
        description="View the publicly listed Google rating snapshot for Glory Beauty Studio in Balanagar, Hyderabad and read genuine customer feedback directly on Google."
        path="/reviews"
      />

      <section className="bg-ivory paper-tint pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-border-soft">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <p className="eyebrow inline-flex items-center gap-3">
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            <span>Customer Feedback</span>
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
          </p>
          <h1 className="heading-hero mt-5 text-ink">
            Kind words from our <em className="italic font-normal text-burgundy">customers</em>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15.5px] sm:text-lg leading-relaxed text-muted">
            To maintain complete honesty and authenticity, this website does not display
            invented testimonials or sample ratings. Follow the link below to read real
            reviews posted directly on Google.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-14">
          <ReviewSummary />

          {approvedReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {approvedReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-border-soft bg-blush-bg/65 p-6 sm:p-8 text-center">
              <ShieldCheck
                className="mx-auto h-7 w-7 text-burgundy"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h2 className="mt-3 font-serif text-2xl text-ink">
                No individual review excerpts added yet
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Once the owner approves specific genuine Google review quotations for
                website display, they can be added to{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-burgundy">
                  src/data/reviews.ts
                </code>{' '}
                and will appear automatically in this grid.
              </p>
              <a
                href={businessConfig.maps.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary mt-5 text-[13px]"
              >
                Open Google Reviews
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
