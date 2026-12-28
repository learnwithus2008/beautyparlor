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
  appointmentSchema,
  getTodayLocalDateString,
  normalizeIndianPhone,
  preferredTimeWindows,
  type AppointmentFormValues,
} from '../../lib/validation';
import { confirmedServices, proposedServices } from '../../data/services';
import {
  buildAppointmentWhatsAppUrl,
  businessConfig,
} from '../../config/business';
import { ErrorState } from '../common/StatusStates';

interface AppointmentFormProps {
  initialService?: string;
}

type SubmissionState =
  | { mode: 'idle' }
  | { mode: 'submitting' }
  | { mode: 'whatsapp-ready'; values: AppointmentFormValues; whatsappUrl: string | null }
  | { mode: 'sent'; values: AppointmentFormValues }
  | { mode: 'error'; message: string };

export function AppointmentForm({ initialService = '' }: AppointmentFormProps) {
  const [status, setStatus] = useState<SubmissionState>({ mode: 'idle' });
  const minDate = getTodayLocalDateString();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      fullName: '',
      mobile: '',
      email: '',
      service: initialService || confirmedServices[0].name,
      preferredDate: minDate,
      preferredTime: preferredTimeWindows[0],
      message: '',
      consent: false,
    },
  });

  const onSubmit = async (values: AppointmentFormValues) => {
    if (status.mode === 'submitting') return;
    setStatus({ mode: 'submitting' });

    const sanitizedValues: AppointmentFormValues = {
      ...values,
      mobile: `+91 ${normalizeIndianPhone(values.mobile)}`,
    };

    try {
      const apiUrl = businessConfig.integrations.appointmentApiUrl;
      const useProductionApi = !businessConfig.integrations.demoMode && Boolean(apiUrl);

      if (useProductionApi && apiUrl) {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sanitizedValues),
        });

        if (!response.ok) {
          throw new Error(
            'Unable to submit your enquiry right now. Please call the studio directly.',
          );
        }

        setStatus({ mode: 'sent', values: sanitizedValues });
        return;
      }

      const whatsappUrl = buildAppointmentWhatsAppUrl({
        fullName: sanitizedValues.fullName,
        mobile: sanitizedValues.mobile,
        email: sanitizedValues.email || undefined,
        service: sanitizedValues.service,
        preferredDate: sanitizedValues.preferredDate,
        preferredTime: sanitizedValues.preferredTime,
        message: sanitizedValues.message || undefined,
      });

      setStatus({
        mode: 'whatsapp-ready',
        values: sanitizedValues,
        whatsappUrl,
      });

      // Open WhatsApp with the pre-filled message for the user to review & send.
      if (whatsappUrl) {
        const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        if (!opened) {
          // Popup blockers may block window.open on some mobile browsers;
          // navigate directly, and the summary button also remains available.
          window.location.assign(whatsappUrl);
        }
      }
    } catch (error) {
      setStatus({
        mode: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Something went wrong while preparing your request.',
      });
    }
  };

  if (status.mode === 'whatsapp-ready') {
    return (
      <div
        className="rounded-2xl sm:rounded-3xl border border-champagne/65 bg-surface p-5 sm:p-9 shadow-[0_24px_48px_-28px_rgba(112,47,69,0.22)]"
        role="status"
        aria-live="polite"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-champagne/60 bg-blush-bg px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-burgundy">
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Ready to Send on WhatsApp</span>
        </div>

        <h2 className="mt-4 font-serif text-2xl sm:text-3xl text-ink leading-tight">
          Continue your request on WhatsApp
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          Your appointment details are formatted below and prepared for WhatsApp{' '}
          <strong className="font-semibold text-ink">
            ({businessConfig.phone.display})
          </strong>
          . Review the message in WhatsApp and tap{' '}
          <strong className="font-semibold text-ink">Send</strong>. Your visit is
          confirmed only after Glory Beauty Studio replies.
        </p>

        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 rounded-2xl border border-border-soft bg-ivory p-4 sm:p-5 text-sm">
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Full Name
            </dt>
            <dd className="mt-1 font-medium text-ink break-words">
              {status.values.fullName}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Mobile Number
            </dt>
            <dd className="mt-1 font-medium text-ink break-words">
              {status.values.mobile}
            </dd>
          </div>
          {status.values.email && (
            <div className="min-w-0 sm:col-span-2">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Email
              </dt>
              <dd className="mt-1 font-medium text-ink break-all">
                {status.values.email}
              </dd>
            </div>
          )}
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Selected Service
            </dt>
            <dd className="mt-1 font-medium text-burgundy break-words">
              {status.values.service}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Preferred Date &amp; Time
            </dt>
            <dd className="mt-1 font-medium text-ink break-words">
              {status.values.preferredDate} · {status.values.preferredTime}
            </dd>
          </div>
          {status.values.message && (
            <div className="min-w-0 sm:col-span-2">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                Notes
              </dt>
              <dd className="mt-1 text-ink whitespace-pre-wrap break-words">
                {status.values.message}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          {status.whatsappUrl && (
            <a
              href={status.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto justify-center"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Open WhatsApp &amp; Send</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
          <a
            href={businessConfig.phone.href}
            className="btn-secondary w-full sm:w-auto justify-center"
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
            className="btn-secondary w-full sm:w-auto justify-center"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Edit or New Request</span>
          </button>
        </div>

        <p className="mt-4 text-xs text-muted">
          Didn&apos;t redirect automatically? Tap <strong>Open WhatsApp &amp; Send</strong>{' '}
          above.
        </p>
      </div>
    );
  }

  if (status.mode === 'sent') {
    return (
      <div
        className="rounded-2xl sm:rounded-3xl border border-champagne/65 bg-surface p-6 sm:p-10 text-center"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blush-bg text-burgundy">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-serif text-3xl text-ink">
          Enquiry sent to the studio
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-muted">
          Thank you, {status.values.fullName}. Your request for{' '}
          <strong className="text-ink">{status.values.service}</strong> has been received.
          Please note that your appointment is only confirmed once the studio contacts you.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <a href={businessConfig.phone.href} className="btn-primary w-full sm:w-auto">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Studio
          </a>
          <button
            type="button"
            onClick={() => {
              reset();
              setStatus({ mode: 'idle' });
            }}
            className="btn-secondary w-full sm:w-auto"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'mt-1.5 w-full min-h-[48px] rounded-xl border border-border-soft bg-ivory px-3.5 sm:px-4 py-3 text-[16px] sm:text-[15px] text-ink placeholder:text-muted/70 transition-colors focus:border-burgundy focus:bg-surface focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl sm:rounded-3xl border border-border-soft bg-surface p-5 sm:p-9 shadow-[0_24px_48px_-32px_rgba(45,34,38,0.18)] space-y-5 sm:space-y-6"
    >
      <div className="rounded-2xl border border-champagne/55 bg-blush-bg/75 px-4 py-3.5 text-xs sm:text-[13px] leading-relaxed text-ink">
        <strong className="font-semibold text-burgundy">How Enquiries Work:</strong>{' '}
        Submitting this form prepares your details and redirects you to{' '}
        <strong>WhatsApp</strong> so you can review and send your request directly to
        Glory Beauty Studio ({businessConfig.phone.display}). Appointments are confirmed
        only after the studio replies.
      </div>

      {status.mode === 'error' && (
        <ErrorState
          title="Could not process enquiry"
          description={status.message}
          action={
            <a href={businessConfig.phone.href} className="btn-primary text-[13px]">
              Call {businessConfig.phone.display}
            </a>
          }
        />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div className="min-w-0">
          <label htmlFor="appt-fullName" className="block text-[13px] font-semibold text-ink">
            Full Name <span className="text-burgundy">*</span>
          </label>
          <input
            id="appt-fullName"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'appt-fullName-error' : undefined}
            className={inputBase}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p
              id="appt-fullName-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-burgundy"
            >
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="appt-mobile" className="block text-[13px] font-semibold text-ink">
            Mobile Number (India) <span className="text-burgundy">*</span>
          </label>
          <input
            id="appt-mobile"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="e.g. 98765 43210"
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'appt-mobile-error' : undefined}
            className={inputBase}
            {...register('mobile')}
          />
          {errors.mobile && (
            <p
              id="appt-mobile-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-burgundy"
            >
              {errors.mobile.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div className="min-w-0">
          <label htmlFor="appt-email" className="block text-[13px] font-semibold text-ink">
            Email Address <span className="font-normal text-muted">(Optional)</span>
          </label>
          <input
            id="appt-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'appt-email-error' : undefined}
            className={inputBase}
            {...register('email')}
          />
          {errors.email && (
            <p
              id="appt-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-burgundy"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="appt-service" className="block text-[13px] font-semibold text-ink">
            Selected Service <span className="text-burgundy">*</span>
          </label>
          <select
            id="appt-service"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'appt-service-error' : undefined}
            className={inputBase}
            {...register('service')}
          >
            <optgroup label="Confirmed Service Enquiries">
              {confirmedServices.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Proposed (Confirm Availability With Studio)">
              {proposedServices.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} (Enquiry)
                </option>
              ))}
            </optgroup>
            <option value="General Beauty Enquiry">General Beauty Enquiry</option>
          </select>
          {errors.service && (
            <p
              id="appt-service-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-burgundy"
            >
              {errors.service.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div className="min-w-0">
          <label htmlFor="appt-date" className="block text-[13px] font-semibold text-ink">
            Preferred Date <span className="text-burgundy">*</span>
          </label>
          <input
            id="appt-date"
            type="date"
            min={minDate}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby="appt-date-hint appt-date-error"
            className={inputBase}
            {...register('preferredDate')}
          />
          <p id="appt-date-hint" className="mt-1 text-[11.5px] text-muted">
            Listed hours: Mon–Sat. Sunday timings unconfirmed.
          </p>
          {errors.preferredDate && (
            <p
              id="appt-date-error"
              role="alert"
              className="mt-1 text-xs font-medium text-burgundy"
            >
              {errors.preferredDate.message}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="appt-time" className="block text-[13px] font-semibold text-ink">
            Preferred Time Window <span className="text-burgundy">*</span>
          </label>
          <select
            id="appt-time"
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby="appt-time-hint appt-time-error"
            className={inputBase}
            {...register('preferredTime')}
          >
            {preferredTimeWindows.map((windowLabel) => (
              <option key={windowLabel} value={windowLabel}>
                {windowLabel}
              </option>
            ))}
          </select>
          <p id="appt-time-hint" className="mt-1 text-[11.5px] text-muted">
            Preferred windows are not live slot availability.
          </p>
          {errors.preferredTime && (
            <p
              id="appt-time-error"
              role="alert"
              className="mt-1 text-xs font-medium text-burgundy"
            >
              {errors.preferredTime.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="appt-message" className="block text-[13px] font-semibold text-ink">
          Message or Questions <span className="font-normal text-muted">(Optional)</span>
        </label>
        <textarea
          id="appt-message"
          rows={4}
          placeholder="Let us know any preferences or questions about your visit..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'appt-message-error' : undefined}
          className={`${inputBase} min-h-[112px] resize-y`}
          {...register('message')}
        />
        {errors.message && (
          <p
            id="appt-message-error"
            role="alert"
            className="mt-1 text-xs font-medium text-burgundy"
          >
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 rounded border-border-soft accent-burgundy shrink-0"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'appt-consent-error' : undefined}
            {...register('consent')}
          />
          <span className="text-[13px] leading-relaxed text-muted">
            I understand that submitting this form redirects my details to WhatsApp to
            request an appointment and does not confirm a booking until Glory Beauty
            Studio replies.
          </span>
        </label>
        {errors.consent && (
          <p
            id="appt-consent-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-burgundy"
          >
            {errors.consent.message}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={status.mode === 'submitting'}
          className="btn-primary w-full sm:w-auto sm:min-w-[260px]"
        >
          {status.mode === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Preparing WhatsApp...
            </>
          ) : (
            <>
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Continue to WhatsApp</span>
            </>
          )}
        </button>

        <span className="text-center sm:text-left text-xs text-muted">
          Prefer calling directly?{' '}
          <a
            href={businessConfig.phone.href}
            className="font-semibold text-burgundy hover:underline underline-offset-4"
          >
            {businessConfig.phone.display}
          </a>
        </span>
      </div>
    </form>
  );
}
