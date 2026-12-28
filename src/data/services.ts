import type { ServiceCategory, ServiceItem } from '../types';

export const serviceCategories: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'hair', label: 'Hair Care' },
  { id: 'skin', label: 'Skin Care' },
  { id: 'grooming', label: 'Eyebrow Grooming' },
  { id: 'makeup', label: 'Makeup (Proposed)' },
  { id: 'hands-feet', label: 'Hands & Feet (Proposed)' },
  { id: 'packages', label: 'Packages (Proposed)' },
];

/**
 * Research-supported services currently displayed as confirmed categories.
 * Prices and durations are intentionally null until verified with the owner.
 */
export const confirmedServices: ServiceItem[] = [
  {
    id: 'haircuts-hair-care',
    slug: 'haircuts-hair-care',
    name: 'Haircuts & Hair Care',
    category: 'hair',
    categoryLabel: 'Hair Care',
    status: 'confirmed',
    shortDescription:
      'Everyday trims, shaping, and hair care enquiries tailored to your natural hair texture and comfort.',
    details:
      'Enquire directly with the studio for haircut options, trims, and routine hair care guidance suited to your preference and schedule.',
    image: '/images/service-hair.jpg',
    imageAlt:
      'Close-up editorial illustration of healthy dark wavy hair being gently brushed in warm daylight',
    isIllustrativeImage: true,
    price: null,
    duration: null,
  },
  {
    id: 'facial-clean-ups',
    slug: 'facial-clean-ups',
    name: 'Facial Clean-Ups',
    category: 'skin',
    categoryLabel: 'Skin Care',
    status: 'confirmed',
    shortDescription:
      'Calm, refreshing facial clean-ups designed to leave skin feeling clean, rested, and cared for.',
    details:
      'A gentle studio moment for routine skin freshness. Speak with the salon to select a clean-up option that suits your skin type and comfort.',
    image: '/images/service-facial.jpg',
    imageAlt:
      'Serene editorial illustration of a relaxing facial clean-up in soft natural lighting',
    isIllustrativeImage: true,
    price: null,
    duration: null,
  },
  {
    id: 'eyebrow-grooming',
    slug: 'eyebrow-grooming',
    name: 'Eyebrow Grooming',
    category: 'grooming',
    categoryLabel: 'Eyebrow Grooming',
    status: 'confirmed',
    shortDescription:
      'Neat, natural eyebrow shaping and routine grooming handled with careful personal attention.',
    details:
      'Refined everyday grooming focused on clean balance and natural shape. Contact the studio to enquire about walk-in or scheduled timings.',
    image: '/images/service-brows.jpg',
    imageAlt:
      'Close-up editorial illustration of neatly groomed natural eyebrows in soft daylight',
    isIllustrativeImage: true,
    price: null,
    duration: null,
  },
];

/**
 * Proposed service categories requiring explicit owner confirmation before
 * being presented as active Glory Beauty Studio offerings.
 */
export const proposedServices: ServiceItem[] = [
  {
    id: 'hair-treatments',
    slug: 'hair-treatments',
    name: 'Hair Treatments',
    category: 'hair',
    categoryLabel: 'Hair Care',
    status: 'proposed',
    shortDescription:
      'Proposed category — conditioning and scalp care options pending owner confirmation.',
    details:
      'Included as a placeholder for the studio proposal. Please contact Glory Beauty Studio directly to confirm whether this service is currently offered.',
    image: '/images/service-hair.jpg',
    imageAlt: 'Illustrative hair care photography placeholder',
    isIllustrativeImage: true,
    price: null,
    duration: null,
  },
  {
    id: 'bridal-makeup',
    slug: 'bridal-makeup',
    name: 'Bridal Makeup',
    category: 'makeup',
    categoryLabel: 'Makeup',
    status: 'proposed',
    shortDescription:
      'Proposed category — traditional or understated bridal styling pending owner confirmation.',
    details:
      'Not yet confirmed as an active offering. Enquire directly with the studio regarding bridal booking availability and consultation options.',
    image: '/images/service-bridal.jpg',
    imageAlt: 'Illustrative editorial portrait for proposed bridal makeup category',
    isIllustrativeImage: true,
    price: null,
    duration: null,
  },
  {
    id: 'party-makeup',
    slug: 'party-makeup',
    name: 'Party Makeup',
    category: 'makeup',
    categoryLabel: 'Makeup',
    status: 'proposed',
    shortDescription:
      'Proposed category — soft festive and occasion makeup enquiries pending owner confirmation.',
    details:
      'Not yet confirmed as an active offering. Call +91 90103 83822 to ask about event or festive makeup availability.',
    image: '/images/gallery-makeup.jpg',
    imageAlt: 'Illustrative soft evening makeup portrait placeholder',
    isIllustrativeImage: true,
    price: null,
    duration: null,
  },
  {
    id: 'manicure',
    slug: 'manicure',
    name: 'Manicure',
    category: 'hands-feet',
    categoryLabel: 'Hands & Feet',
    status: 'proposed',
    shortDescription:
      'Proposed category — neat nail shaping and hand care pending owner confirmation.',
    details:
      'Included for demo proposal review only. Please verify availability directly with Glory Beauty Studio.',
    image: '/images/gallery-skincare.jpg',
    imageAlt: 'Illustrative botanical beauty linen and ceramic bowl placeholder for proposed manicure category',
    isIllustrativeImage: true,
    price: null,
    duration: null,
  },
  {
    id: 'pedicure',
    slug: 'pedicure',
    name: 'Pedicure',
    category: 'hands-feet',
    categoryLabel: 'Hands & Feet',
    status: 'proposed',
    shortDescription:
      'Proposed category — relaxing foot grooming and care pending owner confirmation.',
    details:
      'Included for demo proposal review only. Please verify availability directly with Glory Beauty Studio.',
    image: '/images/gallery-skincare.jpg',
    imageAlt: 'Illustrative spa linen and ceramic bowl photography placeholder',
    isIllustrativeImage: true,
    price: null,
    duration: null,
  },
  {
    id: 'waxing',
    slug: 'waxing',
    name: 'Waxing',
    category: 'grooming',
    categoryLabel: 'Grooming',
    status: 'proposed',
    shortDescription:
      'Proposed category — routine grooming and waxing options pending owner confirmation.',
    details:
      'Included for demo proposal review only. Please call the studio directly to confirm available services.',
    image: '/images/gallery-skincare.jpg',
    imageAlt: 'Illustrative botanical skincare setup placeholder',
    isIllustrativeImage: true,
    price: null,
    duration: null,
  },
  {
    id: 'beauty-packages',
    slug: 'beauty-packages',
    name: 'Beauty Packages',
    category: 'packages',
    categoryLabel: 'Packages',
    status: 'proposed',
    shortDescription:
      'Proposed category — bundled grooming visits pending owner confirmation and pricing.',
    details:
      'Custom packages can be added here once approved by the owner with confirmed inclusions and pricing.',
    image: '/images/studio-interior.jpg',
    imageAlt: 'Illustrative boutique beauty studio interior placeholder',
    isIllustrativeImage: true,
    price: null,
    duration: null,
  },
];

export const allServices: ServiceItem[] = [...confirmedServices, ...proposedServices];
