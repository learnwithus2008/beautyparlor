import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MessageCircle } from 'lucide-react';
import type { ServiceItem } from '../../types';
import { buildWhatsAppUrl } from '../../config/business';

interface ServiceCardProps {
  service: ServiceItem;
  showExtendedDetails?: boolean;
}

export function ServiceCard({ service, showExtendedDetails = false }: ServiceCardProps) {
  const isProposed = service.status === 'proposed';
  const whatsappUrl = buildWhatsAppUrl(service.name);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-soft bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_-24px_rgba(112,47,69,0.22)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-blush-bg">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          width={800}
          height={600}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm ${
              isProposed
                ? 'bg-ink/82 text-ivory'
                : 'bg-ivory/92 text-burgundy border border-champagne/40'
            }`}
          >
            {isProposed ? 'Owner Confirmation Needed' : service.categoryLabel}
          </span>
        </div>
        {service.isIllustrativeImage && (
          <span className="absolute bottom-2.5 right-2.5 rounded-full bg-ivory/86 px-2.5 py-0.5 text-[10px] font-medium text-muted backdrop-blur-sm">
            Illustrative
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 min-[375px]:p-6">
        <h3 className="heading-card text-ink group-hover:text-burgundy transition-colors">
          {service.name}
        </h3>

        <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">
          {service.shortDescription}
        </p>

        {showExtendedDetails && (
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted/90 border-t border-border-soft/70 pt-3">
            {service.details}
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-soft/80 pt-4 text-[13px]">
            <span className="font-medium text-burgundy">
              {service.price ?? 'Enquire for pricing.'}
            </span>
            {service.duration && (
              <span className="inline-flex items-center gap-1 text-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {service.duration}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 sm:gap-2.5">
            <Link
              to={`/appointment?service=${encodeURIComponent(service.name)}`}
              className={
                isProposed
                  ? 'btn-secondary flex-1 min-w-0 py-2.5 px-3 sm:px-4 text-[13px]'
                  : 'btn-primary flex-1 min-w-0 py-2.5 px-3 sm:px-4 text-[13px]'
              }
            >
              <span className="truncate">{isProposed ? 'Enquire' : 'Book'}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${service.name} on WhatsApp`}
                className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border border-burgundy/40 text-burgundy hover:bg-burgundy hover:text-ivory transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
