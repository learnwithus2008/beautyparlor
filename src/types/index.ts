export interface BusinessHoursRow {
  days: string;
  hours: string;
  status: 'listed' | 'unconfirmed';
}

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'youtube';
  label: string;
  url: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export interface BusinessConfig {
  name: string;
  displayName: string;
  category: string;
  primaryTagline: string;
  secondaryTagline: string;
  shortArea: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    full: string;
  };
  phone: {
    display: string;
    href: string;
  };
  whatsapp: {
    enabled: boolean;
    number: string | null;
    defaultMessage: string;
  };
  email: string | null;
  openingHours: {
    summary: string;
    shortSummary: string;
    sundayNote: string;
    rows: BusinessHoursRow[];
    schemaOpeningHours: string[];
  };
  maps: {
    profileUrl: string;
    embedUrl: string;
  };
  googleReviews: {
    showSnapshot: boolean;
    rating: number;
    maxRating: number;
    reviewCount: number;
    verificationNote: string;
    verificationDate: string;
  };
  socialLinks: SocialLink[];
  team: {
    enabled: boolean;
    members: TeamMember[];
  };
  integrations: {
    demoMode: boolean;
    allowIndexing: boolean;
    siteUrl: string;
    appointmentApiUrl: string | null;
    contactApiUrl: string | null;
  };
}

export type ServiceStatus = 'confirmed' | 'proposed';
export type ServiceCategory =
  | 'all'
  | 'hair'
  | 'skin'
  | 'grooming'
  | 'makeup'
  | 'hands-feet'
  | 'packages';

export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  status: ServiceStatus;
  shortDescription: string;
  details: string;
  image: string;
  imageAlt: string;
  isIllustrativeImage: boolean;
  price?: string | null;
  duration?: string | null;
}

export type GalleryCategory = 'all' | 'hair' | 'skin-care' | 'makeup' | 'studio';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  image: string;
  alt: string;
  aspect: 'portrait' | 'landscape' | 'tall';
  isIllustrative: boolean;
  attribution: string;
  enabled: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface VerifiedReview {
  id: string;
  reviewerName: string;
  rating: number;
  text: string;
  dateLabel: string;
  source: 'Google';
  approvedByOwner: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'info' | 'success' | 'warning';
}
