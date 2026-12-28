import { useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Clock, MapPin, Phone, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  businessConfig,
  navigationItems,
} from '../../config/business';
import { BrandLogo } from '../common/BrandLogo';
import { EDITORIAL_EASE } from '../../lib/motion';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            className="fixed right-0 top-0 bottom-0 flex w-[min(90vw,360px)] flex-col bg-ivory border-l border-border-soft shadow-2xl overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-2 border-b border-border-soft px-4 sm:px-5 py-4">
              <Link to="/" onClick={onClose} aria-label="Glory Beauty Studio Home">
                <BrandLogo variant="horizontal" tone="dark" />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border-soft text-ink hover:border-burgundy hover:text-burgundy transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between px-6 py-7">
              <ul className="flex flex-col divide-y divide-border-soft/70">
                {navigationItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex min-h-[52px] items-center justify-between font-serif text-[26px] tracking-[-0.01em] transition-colors ${
                          isActive
                            ? 'text-burgundy italic'
                            : 'text-ink hover:text-burgundy'
                        }`
                      }
                    >
                      {item.label}
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-champagne"
                        aria-hidden="true"
                      />
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-5 border-t border-border-soft pt-6">
                <Link
                  to="/appointment"
                  onClick={onClose}
                  className="btn-primary w-full justify-center"
                >
                  Book Appointment
                </Link>

                <div className="space-y-2.5 text-sm text-muted">
                  <a
                    href={businessConfig.phone.href}
                    className="flex min-h-[44px] items-center gap-3 text-ink font-medium hover:text-burgundy transition-colors"
                  >
                    <Phone className="h-4 w-4 text-burgundy shrink-0" aria-hidden="true" />
                    <span>{businessConfig.phone.display}</span>
                  </a>
                  <p className="flex items-start gap-3">
                    <Clock className="h-4 w-4 mt-0.5 text-burgundy shrink-0" aria-hidden="true" />
                    <span>{businessConfig.openingHours.summary}</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 mt-0.5 text-burgundy shrink-0" aria-hidden="true" />
                    <span>{businessConfig.address.line1}, Hyderabad</span>
                  </p>
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary w-full justify-center mt-2"
                    >
                      Message on WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
