import type { BusinessConfig } from '../types';

const env = import.meta.env;

const demoMode = env.VITE_DEMO_MODE !== 'false';
const allowIndexing = env.VITE_ALLOW_INDEXING === 'true';
// Uses VITE_WHATSAPP_NUMBER if set, otherwise defaults to the studio's listed phone number.
// Confirm with the owner that +91 90103 83822 is active on WhatsApp before public launch.
const whatsappNumber = env.VITE_WHATSAPP_NUMBER?.trim() || '919010383822';
const whatsappEnabled = env.VITE_WHATSAPP_ENABLED !== 'false' && Boolean(whatsappNumber);

/**
 * Centralized, owner-editable business configuration for Glory Beauty Studio.
 *
 * Only publicly listed details are populated here. Unconfirmed fields remain
 * null, empty, or disabled until explicitly verified by the studio owner.
 */
export const businessConfig: BusinessConfig = {
  name: 'GLORY BEAUTY STUDIO',
  displayName: 'Glory Beauty Studio',
  category: 'Beauty Salon',
  primaryTagline: 'Beauty begins with you.',
  secondaryTagline: 'Your beauty. Your confidence. Your moment.',
  shortArea: 'Balanagar, Hyderabad',

  address: {
    line1: '6-94, Raju Colony, Balanagar',
    line2: 'Opposite Balaji Medical, Ashish Mobile inside',
    city: 'Hyderabad',
    state: 'Telangana',
    postalCode: '500042',
    country: 'India',
    full: '6-94, Raju Colony, Balanagar, opposite Balaji Medical, Ashish Mobile inside, Hyderabad, Telangana – 500042',
  },

  phone: {
    display: '+91 90103 83822',
    href: 'tel:+919010383822',
  },

  // Enabled with the studio's listed number by default; override via VITE_WHATSAPP_NUMBER
  // or disable via VITE_WHATSAPP_ENABLED=false in .env.local.
  whatsapp: {
    enabled: whatsappEnabled,
    number: whatsappNumber,
    defaultMessage:
      'Hello Glory Beauty Studio, I would like to enquire about your beauty services and appointment availability.',
  },

  // Intentionally null until the owner provides an official email address.
  email: null,

  openingHours: {
    summary: 'Monday to Saturday, 11:00 AM – 9:30 PM',
    shortSummary: 'Mon–Sat · 11:00 AM – 9:30 PM',
    sundayNote: 'Sunday timings: Please call the studio to confirm.',
    rows: [
      {
        days: 'Monday – Saturday',
        hours: '11:00 AM – 9:30 PM',
        status: 'listed',
      },
      {
        days: 'Sunday',
        hours: 'Unconfirmed — please call',
        status: 'unconfirmed',
      },
    ],
    schemaOpeningHours: ['Mo-Sa 11:00-21:30'],
  },

  maps: {
    profileUrl: 'https://maps.app.goo.gl/CiJtMBunyPW2Exdg8',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2187.855739483252!2d78.45352969839479!3d17.467928800000017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb915ee5c88c81%3A0x865f70a23f8907d7!2sGLORY%20BEAUTY%20STUDIO!5e1!3m2!1sen!2sin!4v1798460407224!5m2!1sen!2sin',
  },

  // Editable public research snapshot. Toggle showSnapshot to false to hide.
  googleReviews: {
    showSnapshot: true,
    rating: 4.9,
    maxRating: 5,
    reviewCount: 41,
    verificationNote: 'Public Google listing research snapshot',
    verificationDate: 'Verify live count on Google Maps',
  },

  // Leave empty until official social handles are confirmed by the owner.
  socialLinks: [],

  // Hidden until real team member names, roles, and approved photos are provided.
  team: {
    enabled: false,
    members: [],
  },

  integrations: {
    demoMode,
    allowIndexing,
    siteUrl: env.VITE_SITE_URL?.trim() || '',
    appointmentApiUrl: env.VITE_APPOINTMENT_API_URL?.trim() || null,
    contactApiUrl: env.VITE_CONTACT_API_URL?.trim() || null,
  },
};

export function buildWhatsAppUrl(serviceName?: string): string | null {
  if (!businessConfig.whatsapp.enabled || !businessConfig.whatsapp.number) {
    return null;
  }

  const sanitized = businessConfig.whatsapp.number.replace(/\D/g, '');
  if (!sanitized) return null;

  const message = serviceName
    ? `Hello Glory Beauty Studio, I would like to enquire about ${serviceName} and appointment availability.`
    : businessConfig.whatsapp.defaultMessage;

  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}

export interface AppointmentWhatsAppPayload {
  fullName: string;
  mobile: string;
  email?: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
}

export function buildAppointmentWhatsAppUrl(
  payload: AppointmentWhatsAppPayload,
): string | null {
  if (!businessConfig.whatsapp.enabled || !businessConfig.whatsapp.number) {
    return null;
  }

  const sanitized = businessConfig.whatsapp.number.replace(/\D/g, '');
  if (!sanitized) return null;

  const lines = [
    'Hello Glory Beauty Studio, I would like to request an appointment:',
    '',
    `Name: ${payload.fullName}`,
    `Mobile: ${payload.mobile}`,
    ...(payload.email ? [`Email: ${payload.email}`] : []),
    `Service: ${payload.service}`,
    `Preferred Date: ${payload.preferredDate}`,
    `Preferred Time: ${payload.preferredTime}`,
    ...(payload.message ? [`Notes: ${payload.message}`] : []),
    '',
    'Please confirm availability and pricing. Thank you!',
  ];

  return `https://wa.me/${sanitized}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface ContactWhatsAppPayload {
  name: string;
  mobile: string;
  email?: string;
  message: string;
}

export function buildContactWhatsAppUrl(
  payload: ContactWhatsAppPayload,
): string | null {
  if (!businessConfig.whatsapp.enabled || !businessConfig.whatsapp.number) {
    return null;
  }

  const sanitized = businessConfig.whatsapp.number.replace(/\D/g, '');
  if (!sanitized) return null;

  const lines = [
    'Hello Glory Beauty Studio, I have an enquiry:',
    '',
    `Name: ${payload.name}`,
    `Mobile: ${payload.mobile}`,
    ...(payload.email ? [`Email: ${payload.email}`] : []),
    `Message: ${payload.message}`,
  ];

  return `https://wa.me/${sanitized}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const navigationItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
] as const;
