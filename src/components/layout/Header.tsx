import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { navigationItems } from '../../config/business';
import { BrandLogo } from '../common/BrandLogo';
import { MobileNavigation } from './MobileNavigation';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-ivory/95 backdrop-blur-md border-b border-border-soft shadow-[0_10px_30px_-20px_rgba(45,34,38,0.22)]'
            : 'bg-ivory border-b border-border-soft/70'
        }`}
      >
        <div className="mx-auto flex h-[70px] sm:h-[76px] max-w-7xl items-center justify-between gap-2.5 sm:gap-4 px-3.5 sm:px-6 lg:px-10">
          <Link
            to="/"
            className="min-w-0 shrink rounded-md focus-visible:outline-2"
            aria-label="Glory Beauty Studio Home"
          >
            <BrandLogo variant="horizontal" tone="dark" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors ${
                    isActive ? 'text-burgundy' : 'text-ink/85 hover:text-burgundy'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-champagne"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/appointment"
              className="hidden lg:inline-flex btn-primary px-6 py-2.5 text-[13px] whitespace-nowrap"
            >
              Book Appointment
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="flex lg:hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-soft bg-surface text-ink hover:border-burgundy hover:text-burgundy transition-colors"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
