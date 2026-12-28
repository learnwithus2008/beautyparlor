import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  contactSchema,
  normalizeIndianPhone,
  type ContactFormValues,
} from '../../lib/validation';
import { buildContactWhatsAppUrl, businessConfig } from '../../config/business';
import { ErrorState } from '../common/StatusStates';

type ContactStatus =
  | { mode: 'idle' }
  | { mode: 'submitting' }
  | { mode: 'whatsapp-ready'; values: ContactFormValues; whatsappUrl: string | null }
  | { mode: 'sent'; values: ContactFormValues }
  | { mode: 'error'; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<ContactStatus>({ mode: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      mobile: '',
      email: '',
      message: '',
      consent: false,
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (status.mode === 'submitting') return;
    setStatus({ mode: 'submitting' });

    const cleaned: ContactFormValues = {
      ...values,
      mobile: `+91 ${normalizeIndianPhone(values.mobile)}`,
    };

    try {
      const apiUrl = businessConfig.integrations.contactApiUrl;
      if (!businessConfig.integrations.demoMode && apiUrl) {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cleaned),
        });
        if (!res.ok) {
          throw new Error('Could not send your message right now. Please call the studio.');
        }
        setStatus({ mode: 'sent', values: cleaned });
        return;
      }

      const whatsappUrl = buildContactWhatsAppUrl({
        name: cleaned.name,
        mobile: cleaned.mobile,
        email: cleaned.email || undefined,
        message: cleaned.message,
      });

      setStatus({ mode: 'whatsapp-ready', values: cleaned, whatsappUrl });

      if (whatsappUrl) {
        const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        if (!opened) {
          window.location.assign(whatsappUrl);
        }
      }
    } catch (err) {
      setStatus({
        mode: 'error',
        message: err instanceof Error ? err.message : 'Unable to send your enquiry.',
      });
    }
  };

  if (status.mode === 'whatsapp-ready') {
    return (
      <div
        className="rounded-2xl sm:rounded-3xl border border-champagne/60 bg-surface p-5 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <p className="inline-flex items-center gap-2 rounded-full bg-blush-bg px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-burgundy">
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Ready to Send on WhatsApp</span>
        </p>
        <h3 className="mt-4 font-serif text-2xl sm:text-3xl text-ink leading-tight">
          Continue your enquiry on WhatsApp
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed">
          Review the message below in WhatsApp ({businessConfig.phone.display}) and tap{' '}
          <strong className="font-semibold text-ink">Send</strong>.
        </p>
        <div className="mt-4 rounded-xl border border-border-soft bg-ivory p-4 text-sm space-y-1.5 break-words">
          <p>
            <strong className="text-ink">Name:</strong> {status.values.name}
          </p>
          <p>
            <strong className="text-ink">Mobile:</strong> {status.values.mobile}
          </p>
          {status.values.email && (
            <p className="break-all">
              <strong className="text-ink">Email:</strong> {status.values.email}
            </p>
          )}
          <p className="whitespace-pre-wrap">
            <strong className="text-ink">Message:</strong> {status.values.message}
          </p>
        </div>
        <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          {status.whatsappUrl && (
            <a
              href={status.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto justify-center text-[13px]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Open WhatsApp &amp; Send</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
          <a
            href={businessConfig.phone.href}
            className="btn-secondary w-full sm:w-auto justify-center text-[13px]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call {businessConfig.phone.display}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              reset();
              setStatus({ mode: 'idle' });
            }}
            className="btn-secondary w-full sm:w-auto justify-center text-[13px]"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Reset Form</span>
          </button>
        </div>
      </div>
    );
  }

  if (status.mode === 'sent') {
    return (
      <div
        className="rounded-2xl sm:rounded-3xl border border-champagne/60 bg-surface p-6 sm:p-8 text-center"
        role="status"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-burgundy" aria-hidden="true" />
        <h3 className="mt-4 font-serif text-2xl text-ink">Message sent</h3>
        <p className="mt-2 text-sm text-muted">
          Thank you, {status.values.name}. The studio will respond as soon as possible.
        </p>
      </div>
    );
  }

  const inputBase =
    'mt-1.5 w-full min-h-[48px] rounded-xl border border-border-soft bg-ivory px-3.5 sm:px-4 py-3 text-[16px] sm:text-[15px] text-ink placeholder:text-muted/70 transition-colors focus:border-burgundy focus:bg-surface focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl sm:rounded-3xl border border-border-soft bg-surface p-5 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl text-ink">Send an Enquiry</h2>
        <p className="mt-1.5 text-sm text-muted">
          Have a question about services, timings, or directions? Submitting redirects
          you straight to WhatsApp with your message ready to send.
        </p>
      </div>

      {status.mode === 'error' && (
        <ErrorState title="Unable to send" description={status.message} />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="min-w-0">
          <label htmlFor="contact-name" className="block text-[13px] font-semibold text-ink">
            Name <span className="text-burgundy">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            className={inputBase}
            {...register('name')}
          />
          {errors.name && (
            <p role="alert" className="mt-1 text-xs font-medium text-burgundy">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="contact-mobile" className="block text-[13px] font-semibold text-ink">
            Mobile Number <span className="text-burgundy">*</span>
          </label>
          <input
            id="contact-mobile"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="10-digit mobile number"
            aria-invalid={Boolean(errors.mobile)}
            className={inputBase}
            {...register('mobile')}
          />
          {errors.mobile && (
            <p role="alert" className="mt-1 text-xs font-medium text-burgundy">
              {errors.mobile.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-[13px] font-semibold text-ink">
          Email <span className="font-normal text-muted">(Optional)</span>
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          className={inputBase}
          {...register('email')}
        />
        {errors.email && (
          <p role="alert" className="mt-1 text-xs font-medium text-burgundy">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-[13px] font-semibold text-ink">
          Message <span className="text-burgundy">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="Write your question for Glory Beauty Studio..."
          aria-invalid={Boolean(errors.message)}
          className={`${inputBase} min-h-[112px] resize-y`}
          {...register('message')}
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-xs font-medium text-burgundy">
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 rounded border-border-soft accent-burgundy shrink-0"
            {...register('consent')}
          />
          <span className="text-xs leading-relaxed text-muted">
            I understand that submitting opens WhatsApp with my enquiry details so I can
            review and send the message directly.
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1 text-xs font-medium text-burgundy">
            {errors.consent.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status.mode === 'submitting'}
        className="btn-primary w-full sm:w-auto"
      >
        {status.mode === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Preparing WhatsApp...
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </>
        )}
      </button>
    </form>
  );
}
