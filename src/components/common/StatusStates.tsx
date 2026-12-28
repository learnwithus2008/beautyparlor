import { AlertTriangle, Inbox, Loader2 } from 'lucide-react';

export function LoadingState({ label = 'Loading page...' }: { label?: string }) {
  return (
    <div
      className="min-h-[50vh] flex flex-col items-center justify-center gap-3 px-6 py-20 text-center"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-7 w-7 text-burgundy animate-spin" aria-hidden="true" />
      <p className="font-serif text-xl text-ink">{label}</p>
    </div>
  );
}

interface StateCardProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function ErrorState({ title, description, action }: StateCardProps) {
  return (
    <div
      className="rounded-2xl border border-burgundy/25 bg-blush-bg/60 p-6 sm:p-8 text-center"
      role="alert"
    >
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-surface text-burgundy border border-border-soft">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-serif text-2xl text-ink">{title}</h3>
      <p className="mt-2 max-w-md mx-auto text-sm leading-relaxed text-muted">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function EmptyState({ title, description, action }: StateCardProps) {
  return (
    <div className="rounded-2xl border border-border-soft bg-surface p-8 sm:p-10 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blush-bg text-burgundy">
        <Inbox className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-serif text-2xl text-ink">{title}</h3>
      <p className="mt-2 max-w-md mx-auto text-sm leading-relaxed text-muted">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
