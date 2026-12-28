import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, businessConfig } from '../../config/business';

export function MobileActionBar() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <nav
      aria-label="Quick studio actions"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-ivory/97 backdrop-blur-md border-t border-border-soft shadow-[0_-10px_28px_-18px_rgba(45,34,38,0.28)] safe-pb"
    >
      <div
        className={`grid ${whatsappUrl ? 'grid-cols-4' : 'grid-cols-3'} divide-x divide-border-soft/70`}
      >
        <a
          href={businessConfig.phone.href}
          className="flex min-h-[58px] min-w-0 flex-col items-center justify-center gap-1 px-1 py-2 text-[9.5px] min-[360px]:text-[10.5px] sm:text-[11px] font-semibold tracking-[0.01em] text-ink hover:text-burgundy active:bg-blush-bg transition-colors"
        >
          <Phone className="h-4 w-4 text-burgundy shrink-0" aria-hidden="true" />
          <span className="max-w-full truncate">Call</span>
        </a>

        <Link
          to="/appointment"
          className="flex min-h-[58px] min-w-0 flex-col items-center justify-center gap-1 bg-burgundy px-1 py-2 text-[9.5px] min-[360px]:text-[10.5px] sm:text-[11px] font-semibold tracking-[0.01em] text-ivory hover:bg-burgundy-hover transition-colors"
        >
          <CalendarDays className="h-4 w-4 text-ivory shrink-0" aria-hidden="true" />
          <span className="max-w-full truncate">Book</span>
        </Link>

        <a
          href={businessConfig.maps.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[58px] min-w-0 flex-col items-center justify-center gap-1 px-1 py-2 text-[9.5px] min-[360px]:text-[10.5px] sm:text-[11px] font-semibold tracking-[0.01em] text-ink hover:text-burgundy active:bg-blush-bg transition-colors"
        >
          <MapPin className="h-4 w-4 text-burgundy shrink-0" aria-hidden="true" />
          <span className="max-w-full truncate">Directions</span>
        </a>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[58px] min-w-0 flex-col items-center justify-center gap-1 px-1 py-2 text-[9.5px] min-[360px]:text-[10.5px] sm:text-[11px] font-semibold tracking-[0.01em] text-ink hover:text-burgundy active:bg-blush-bg transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-burgundy shrink-0" aria-hidden="true" />
            <span className="max-w-full truncate">WhatsApp</span>
          </a>
        )}
      </div>
    </nav>
  );
}
