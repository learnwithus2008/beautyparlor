import type { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <article className="group rounded-2xl border border-border-soft bg-surface p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-champagne/65 hover:shadow-[0_18px_36px_-24px_rgba(112,47,69,0.2)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-champagne/55 bg-ivory text-burgundy transition-colors duration-300 group-hover:bg-burgundy group-hover:text-ivory group-hover:border-burgundy">
        <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-serif text-[25px] leading-tight text-ink">{title}</h3>
      <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{description}</p>
    </article>
  );
}
