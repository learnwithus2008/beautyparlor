interface BrandLogoProps {
  variant?: 'horizontal' | 'stacked' | 'mark';
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Minimal monogram logo and brand wordmark for Glory Beauty Studio.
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

  const emblem = (size: number) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <ellipse
        cx="32"
        cy="32"
        rx="21"
        ry="25"
        stroke={goldColor}
        strokeWidth="1.4"
      />
      <path
        d="M40.8 23.2c-2-2.9-5.2-4.5-8.9-4.5-6.7 0-11.5 5.4-11.5 13.3 0 7.8 4.9 13.3 11.8 13.3 3.9 0 7.2-1.4 9.5-3.9v-8.8h-8.9v1.8h6.1v5.6c-1.7 1.8-4 2.9-6.6 2.9-5.4 0-9-4.5-9-10.9 0-6.4 3.6-10.9 8.7-10.9 3.4 0 5.9 1.3 7.6 3.7l1.2-1.6Z"
        fill={monogramColor}
      />
    </svg>
  );

  if (variant === 'mark') {
    return <span className={`inline-flex items-center ${className}`}>{emblem(32)}</span>;
  }

  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center gap-2 text-center ${className}`}>
        {emblem(44)}
        <span className="flex flex-col items-center leading-none">
          <span
            className="font-serif text-[21px] font-medium tracking-[0.16em] pl-[0.16em]"
            style={{ color: wordColor }}
          >
            GLORY
          </span>
          <span
            className="mt-1 font-sans text-[8px] font-medium uppercase tracking-[0.26em] pl-[0.26em]"
            style={{ color: subColor }}
          >
            Beauty Studio
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 max-w-full ${className}`}>
      <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 [&>svg]:h-full [&>svg]:w-full">
        {emblem(32)}
      </span>
      <span className="flex flex-col leading-none min-w-0">
        <span
          className="font-serif text-[17px] sm:text-[19px] font-medium tracking-[0.13em]"
          style={{ color: wordColor }}
        >
          GLORY
        </span>
        <span
          className="mt-0.5 font-sans text-[7px] sm:text-[7.5px] font-medium uppercase tracking-[0.22em] whitespace-nowrap"
          style={{ color: subColor }}
        >
          Beauty Studio
        </span>
      </span>
    </span>
  );
}
