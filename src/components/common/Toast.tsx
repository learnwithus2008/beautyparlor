import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ToastMessage } from '../../types';

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  const icon =
    toast?.variant === 'success' ? (
      <CheckCircle2 className="h-5 w-5 text-burgundy shrink-0" />
    ) : toast?.variant === 'warning' ? (
      <AlertCircle className="h-5 w-5 text-burgundy shrink-0" />
    ) : (
      <Info className="h-5 w-5 text-burgundy shrink-0" />
    );

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-24 lg:bottom-6 right-4 left-4 sm:left-auto sm:max-w-sm z-50 pointer-events-none"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-border-soft bg-surface p-4 shadow-[0_18px_40px_-16px_rgba(45,34,38,0.28)]"
          >
            {icon}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-ink">{toast.title}</p>
              {toast.description && (
                <p className="mt-1 text-xs leading-relaxed text-muted">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="rounded-full p-1 text-muted hover:text-burgundy hover:bg-blush-bg transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
