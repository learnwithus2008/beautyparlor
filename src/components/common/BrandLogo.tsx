interface BrandLogoProps {
  variant?: 'horizontal' | 'stacked' | 'mark';
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Original botanical-oval monogram logo for Glory Beauty Studio.
 * Replaceable with owner-approved branding assets once supplied.
 */
export function BrandLogo({
  variant = 'horizontal',
  tone = 'dark',
  className = '',
}: BrandLogoProps) {
  const wordColor = tone === 'light' ? '#FFF9F4' : '#702F45';
  const subColor = tone === 'light' ? '#E8C9C3' : '#706166';
  const monogramColor = tone === 'light' ? '#FFF9F4' : '#702F45';
  const goldColor = '#C5A46D';
  const innerOval = tone === 'light' ? 'rgba(232, 201, 195, 0.45)' : '#E8C9C3';

  const emblem = (size: number) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Thin outer botanical oval */}
      <ellipse
        cx="32"
        cy="32"
        rx="21.5"
        ry="25.5"
        stroke={goldColor}
        strokeWidth="1.25"
      />
      {/* Delicate inner rose outline */}
      <ellipse
        cx="32"
        cy="32"
        rx="18"
        ry="22"
        stroke={innerOval}
        strokeWidth="0.85"
      />
      {/* Small botanical crest leaves at top & bottom */}
      <path
        d="M32 3.5c1.5 1.8 2 3.2 0 4.8-2-1.6-1.5-3 0-4.8Z"
        fill={goldColor}
      />
      <path
        d="M32 55.7c1.2 1.3 1.6 2.5 0 3.8-1.6-1.3-1.2-2.5 0-3.8Z"
        fill={goldColor}
      />
      <circle cx="10.5" cy="32" r="1.2" fill={goldColor} />
      <circle cx="53.5" cy="32" r="1.2" fill={goldColor} />
      {/* Custom serif-inspired G monogram */}
      <path
        d="M40.8 23.2c-2-2.9-5.2-4.5-8.9-4.5-6.7 0-11.5 5.4-11.5 13.3 0 7.8 4.9 13.3 11.8 13.3 3.9 0 7.2-1.4 9.5-3.9v-8.8h-8.9v1.8h6.1v5.6c-1.7 1.8-4 2.9-6.6 2.9-5.4 0-9-4.5-9-10.9 0-6.4 3.6-10.9 8.7-10.9 3.4 0 5.9 1.3 7.6 3.7l1.2-1.6Z"
        fill={monogramColor}
      />
    </svg>
  );

  if (variant === 'mark') {
    return <span className={`inline-flex items-center ${className}`}>{emblem(40)}</span>;
  }

  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center gap-2.5 text-center ${className}`}>
        {emblem(58)}
        <span className="flex flex-col items-center leading-none">
          <span
            className="font-serif text-[26px] font-medium tracking-[0.22em] pl-[0.22em]"
            style={{ color: wordColor }}
          >
            GLORY
          </span>
          <span
            className="mt-1.5 font-sans text-[9.5px] font-medium uppercase tracking-[0.34em] pl-[0.34em]"
            style={{ color: subColor }}
          >
            Beauty Studio
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 max-w-full ${className}`}>
      <span className="inline-flex h-9 w-9 sm:h-[42px] sm:w-[42px] shrink-0 [&>svg]:h-full [&>svg]:w-full">
        {emblem(42)}
      </span>
      <span className="flex flex-col leading-none min-w-0">
        <span
          className="font-serif text-[19px] min-[360px]:text-[21px] sm:text-[24px] font-medium tracking-[0.14em] sm:tracking-[0.18em]"
          style={{ color: wordColor }}
        >
          GLORY
        </span>
        <span
          className="mt-1 font-sans text-[7.5px] min-[360px]:text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.22em] min-[360px]:tracking-[0.26em] sm:tracking-[0.32em] whitespace-nowrap"
          style={{ color: subColor }}
        >
          Beauty Studio
        </span>
      </span>
    </span>
  );
}
