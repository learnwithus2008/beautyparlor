interface BrandLogoProps {
  variant?: 'horizontal' | 'stacked' | 'mark';
  tone?: 'dark' | 'light';
  className?: string;
  brandName?: string;
  logoSrc?: string;
}

/**
 * Placeholder brand logo using a local dummy image and generic wordmark.
 * Replace `logoSrc` (or overwrite public/images/logo-placeholder.svg) and
 * `brandName` with the owner's approved branding assets when ready.
 */
export function BrandLogo({
  variant = 'horizontal',
  tone = 'dark',
  className = '',
  brandName = 'Brand Name',
  logoSrc = '/images/logo-placeholder.svg',
}: BrandLogoProps) {
  const wordColor = tone === 'light' ? '#FFF9F4' : '#702F45';

  const logoImage = (sizeClass: string) => (
    <img
      src={logoSrc}
      alt=""
      width={120}
      height={120}
      decoding="async"
      className={`${sizeClass} shrink-0 rounded-xl object-cover ${
        tone === 'light'
          ? 'ring-1 ring-ivory/25'
          : 'ring-1 ring-border-soft'
      }`}
    />
  );

  if (variant === 'mark') {
    return (
      <span className={`inline-flex items-center ${className}`}>
        {logoImage('h-8 w-8')}
      </span>
    );
  }

  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center gap-2 text-center ${className}`}>
        {logoImage('h-12 w-12')}
        <span
          className="font-serif text-[21px] font-medium uppercase tracking-[0.14em] pl-[0.14em] leading-none"
          style={{ color: wordColor }}
        >
          {brandName}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 max-w-full ${className}`}>
      {logoImage('h-8 w-8 sm:h-9 sm:w-9')}
      <span
        className="font-serif text-[17px] sm:text-[20px] font-medium uppercase tracking-[0.12em] leading-none whitespace-nowrap"
        style={{ color: wordColor }}
      >
        {brandName}
      </span>
    </span>
  );
}
