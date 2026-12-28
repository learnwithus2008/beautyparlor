import { z } from 'zod';

/**
 * Validates Indian 10-digit mobile numbers (optional +91, 91, or leading 0 prefix).
 */
export function normalizeIndianPhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

const indianMobileSchema = z
  .string()
  .trim()
  .min(1, 'Please enter your mobile number.')
  .refine((val) => {
    const normalized = normalizeIndianPhone(val);
    return /^[6-9]\d{9}$/.test(normalized);
  }, 'Please enter a valid 10-digit Indian mobile number.');

const optionalEmailSchema = z
  .string()
  .trim()
  .refine(
    (val) => val === '' || z.string().email().safeParse(val).success,
    'Please enter a valid email address or leave this field blank.',
  );

export function getTodayLocalDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const appointmentSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(80, 'Name should be under 80 characters.'),
  mobile: indianMobileSchema,
  email: optionalEmailSchema,
  service: z.string().trim().min(1, 'Please choose a service to enquire about.'),
  preferredDate: z
    .string()
    .trim()
    .min(1, 'Please select a preferred date.')
    .refine(
      (val) => val >= getTodayLocalDateString(),
      'Please choose today or a future date.',
    ),
  preferredTime: z.string().trim().min(1, 'Please select a preferred time window.'),
  message: z
    .string()
    .trim()
    .max(500, 'Message should be 500 characters or fewer.'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm that you understand this is an enquiry request.',
  }),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(80, 'Name should be under 80 characters.'),
  mobile: indianMobileSchema,
  email: optionalEmailSchema,
  message: z
    .string()
    .trim()
    .min(8, 'Please include a short note about how we can help.')
    .max(600, 'Message should be 600 characters or fewer.'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm before previewing or sending your enquiry.',
  }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const preferredTimeWindows = [
  '11:00 AM – 12:30 PM',
  '12:30 PM – 2:30 PM',
  '2:30 PM – 4:30 PM',
  '4:30 PM – 6:30 PM',
  '6:30 PM – 8:00 PM',
  '8:00 PM – 9:15 PM',
] as const;
