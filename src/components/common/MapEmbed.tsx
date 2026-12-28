import { ExternalLink, MapPin } from 'lucide-react';
import { businessConfig } from '../../config/business';

interface MapEmbedProps {
  heightClass?: string;
  compact?: boolean;
}

export function MapEmbed({ heightClass = 'h-[360px]', compact = false }: MapEmbedProps) {
  return (
    <div className="space-y-3">
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-border-soft bg-blush-bg ${heightClass}`}
      >
        <iframe
          title={`Google Maps location for ${businessConfig.displayName} in Balanagar, Hyderabad`}
          src={businessConfig.maps.embedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {!compact && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
          <p className="inline-flex items-start gap-2 text-xs text-muted">
            <MapPin className="h-3.5 w-3.5 mt-0.5 text-burgundy shrink-0" aria-hidden="true" />
            <span>{businessConfig.address.full}</span>
          </p>
          <a
            href={businessConfig.maps.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary shrink-0 px-5 py-2.5 text-[13px]"
          >
            Get Directions
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
