import { Clock, MapPin } from 'lucide-react';
import { businessConfig } from '../../config/business';

export function AnnouncementBar() {
  return (
    <div className="bg-burgundy text-ivory border-b border-champagne/25">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-1 px-3 sm:px-4 py-2 text-center text-[11px] sm:text-xs font-medium tracking-[0.04em] sm:tracking-[0.06em]">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-champagne shrink-0" aria-hidden="true" />
          <span>Visit us in {businessConfig.shortArea}.</span>
        </span>
        <span
          className="hidden sm:inline-block h-3 w-px bg-champagne/40"
          aria-hidden="true"
        />
        <span className="inline-flex items-center gap-1.5 text-ivory/90">
          <Clock className="h-3.5 w-3.5 text-champagne shrink-0" aria-hidden="true" />
          <span>{businessConfig.openingHours.shortSummary}</span>
        </span>
      </div>
    </div>
  );
}
