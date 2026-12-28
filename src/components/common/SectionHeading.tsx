interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const eyebrowColor = tone === 'light' ? 'text-dusty-rose' : 'text-burgundy';
  const titleColor = tone === 'light' ? 'text-ivory' : 'text-ink';
  const descColor = tone === 'light' ? 'text-ivory/85' : 'text-muted';

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-xl'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`eyebrow ${eyebrowColor} inline-flex flex-wrap items-center gap-2 sm:gap-3 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span
            className="hidden min-[380px]:inline-block h-px w-5 sm:w-7 bg-champagne shrink-0"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
          {isCentered && (
            <span
              className="hidden min-[380px]:inline-block h-px w-5 sm:w-7 bg-champagne shrink-0"
              aria-hidden="true"
            />
          )}
        </p>
      )}
      <h2 className={`heading-section mt-3.5 ${titleColor}`}>{title}</h2>
      {description && (
        <p className={`mt-4 text-[15px] sm:text-base leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
