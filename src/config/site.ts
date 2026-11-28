
/**
 * ============================================================
 * WHITE-LABEL BUSINESS WEBSITE CONFIGURATION
 * ============================================================
 *
 * Business: Lone Star Plumbing & Cooling
 * Location: Austin, Texas, USA
 *
 * To launch a new client website:
 * 1. Duplicate the project.
 * 2. Edit this file.
 * 3. Select a theme.
 * 4. Deploy to Cloudflare Pages.
 *
 * All business-specific content lives here.
 */

// ============================================================
// TYPES
// ============================================================

export type BusinessType =
  | 'Plumber'
  | 'HVACBusiness'
  | 'PlumbingAndHVAC';

export type ThemeName =
  | 'navy-orange'
  | 'emerald-amber'
  | 'slate-red';

export type ServiceCategory =
  | 'plumbing'
  | 'hvac'
  | 'emergency';

export type IconName =
  | 'wrench'
  | 'droplets'
  | 'flame'
  | 'thermometer'
  | 'snowflake'
  | 'wind'
  | 'bath'
  | 'house'
  | 'clock'
  | 'shield-check'
  | 'check-circle'
  | 'star'
  | 'phone'
  | 'map-pin'
  | 'calendar'
  | 'zap';

export interface BusinessAddress {
  street: string;
  city: string;
  state: string;
  stateCode: string;
  zip: string;
  country: string;
  countryCode: string;
}

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface BusinessHours {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}

export interface BusinessContact {
  phone: string;
  phoneDisplay: string;
  email: string;
  emergencyPhone: string;
  emergencyPhoneDisplay: string;
}

export interface BusinessLicense {
  number: string;
  state: string;
  label: string;
  verified: boolean;
}

export interface BusinessSocialLinks {
  facebook?: string;
  instagram?: string;
  yelp?: string;
  google?: string;
  youtube?: string;
}

export interface BusinessRating {
  value: number;
  maxValue: number;
  reviewCount: number;
  platform: string;
  profileUrl: string;
}

export interface BusinessImages {
  logo: string;
  hero: string;
  heroMobile?: string;
  about: string;
  ogImage: string;
  favicon: string;
}

export interface BusinessBranding {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  theme: ThemeName;
  logoAlt: string;
}

export interface BusinessInfo {
  type: BusinessType;
  branding: BusinessBranding;
  contact: BusinessContact;
  address: BusinessAddress;
  coordinates: GeoCoordinates;
  hours: BusinessHours;
  license: BusinessLicense;
  rating: BusinessRating;
  social: BusinessSocialLinks;
  images: BusinessImages;
  foundingYear: number;
  yearsInBusiness: number;
  serviceRadiusMiles: number;
}

export interface SEOConfig {
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  locale: string;
  language: string;
  ogType: 'website';
  twitterCard:
    | 'summary'
    | 'summary_large_image';
  robots: string;
  geoRegion: string;
  geoPlacename: string;
}

export interface TrustBadge {
  icon: IconName;
  title: string;
  description: string;
}

export interface Service {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  category: ServiceCategory;
  icon: IconName;
  startingPrice: number;
  priceLabel: string;
  featured: boolean;
  emergencyAvailable: boolean;
  image: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  source: string;
  verified: boolean;
}

export interface ServiceArea {
  name: string;
  slug: string;
  zipCodes: string[];
  description: string;
}

export interface FormConfig {
  title: string;
  subtitle: string;
  submitLabel: string;
  successMessage: string;
  privacyText: string;
  consentText: string;
  fields: {
    name: boolean;
    phone: boolean;
    email: boolean;
    service: boolean;
    message: boolean;
    preferredDate: boolean;
  };
}

export interface CTAConfig {
  primaryLabel: string;
  secondaryLabel: string;
  emergencyLabel: string;
  phoneLabel: string;
}

export interface SiteConfig {
  business: BusinessInfo;
  seo: SEOConfig;
  trustBadges: TrustBadge[];
  services: Service[];
  reviews: CustomerReview[];
  serviceAreas: ServiceArea[];
  form: FormConfig;
  cta: CTAConfig;
}

// ============================================================
// SITE CONFIGURATION
// ============================================================

export const site: SiteConfig = {
  // ----------------------------------------------------------
  // BUSINESS INFORMATION
  // ----------------------------------------------------------

  business: {
    type: 'PlumbingAndHVAC',

    branding: {
      name: 'Lone Star Plumbing & Cooling',
      shortName: 'Lone Star',
      tagline: 'Your Comfort. Our Commitment.',
      description:
        'Trusted plumbing and HVAC services in Austin, TX. ' +
        'From emergency pipe repairs to complete AC installations, ' +
        'our team keeps your home comfortable year-round.',
      theme: 'navy-orange',
      logoAlt:
        'Lone Star Plumbing & Cooling - Austin Texas',
    },

    contact: {
      phone: '+15125550184',
      phoneDisplay: '(512) 555-0184',

      email: 'info@example.com',

      emergencyPhone: '+15125550184',
      emergencyPhoneDisplay: '(512) 555-0184',
    },

    address: {
      street: '1234 Example Street',
      city: 'Austin',
      state: 'Texas',
      stateCode: 'TX',
      zip: '78701',
      country: 'United States',
      countryCode: 'US',
    },

    // Demo coordinates: replace with the actual
    // business location before production deployment.
    coordinates: {
      latitude: 30.2672,
      longitude: -97.7431,
    },

    hours: {
      monday: 'Open 24 Hours',
      tuesday: 'Open 24 Hours',
      wednesday: 'Open 24 Hours',
      thursday: 'Open 24 Hours',
      friday: 'Open 24 Hours',
      saturday: 'Open 24 Hours',
      sunday: 'Open 24 Hours',
    },

    license: {
      number: 'DEMO - VERIFY BEFORE PUBLICATION',
      state: 'Texas',
      label: 'Licensed & Insured',
      verified: false,
    },

    rating: {
      value: 4.9,
      maxValue: 5,
      reviewCount: 127,
      platform: 'Google',
      profileUrl: 'https://www.google.com/maps',
    },

    social: {
      facebook: '',
      instagram: '',
      yelp: '',
      google: 'https://www.google.com/maps',
      youtube: '',
    },

    images: {
      logo: '/images/logo.svg',

      hero:
        'https://images.unsplash.com/photo-1621905251918-48416bd8575a' +
        '?auto=format&fit=crop&w=1920&q=85',

      heroMobile:
        'https://images.unsplash.com/photo-1621905251918-48416bd8575a' +
        '?auto=format&fit=crop&w=900&q=80',

      about:
        'https://images.unsplash.com/photo-1581092921461-eab62e97a780' +
        '?auto=format&fit=crop&w=1200&q=85',

      ogImage: '/images/og-image.jpg',
      favicon: '/favicon.svg',
    },

    foundingYear: 2014,
    yearsInBusiness: 12,
    serviceRadiusMiles: 35,
  },

  // ----------------------------------------------------------
  // SEO
  // ----------------------------------------------------------

  seo: {
    title:
      'Plumber & HVAC Services in Austin, TX',

    titleTemplate:
      '%s | Lone Star Plumbing & Cooling',

    description:
      'Need a reliable plumber or AC repair in Austin, TX? ' +
      'Lone Star Plumbing & Cooling offers plumbing repairs, ' +
      'drain cleaning, AC installation and 24/7 emergency service. ' +
      'Call today!',

    keywords: [
      'plumber Austin TX',
      'emergency plumber Austin',
      '24 hour plumber Austin TX',
      'AC repair Austin TX',
      'HVAC contractor Austin',
      'air conditioning installation Austin',
      'drain cleaning Austin',
      'water heater repair Austin',
      'plumbing services Austin Texas',
      'HVAC services near me',
    ],

    canonicalUrl: 'https://example.com',

    locale: 'en_US',
    language: 'en-US',

    ogType: 'website',
    twitterCard: 'summary_large_image',

    robots: 'index, follow',

    geoRegion: 'US-TX',
    geoPlacename: 'Austin',
  },

  // ----------------------------------------------------------
  // TRUST BADGES
  // ----------------------------------------------------------

  trustBadges: [
    {
      icon: 'clock',
      title: '24/7 Emergency Service',
      description:
        'Available day and night for urgent repairs.',
    },
    {
      icon: 'shield-check',
      title: 'Licensed & Insured',
      description:
        'Professional service with verified credentials.',
    },
    {
      icon: 'check-circle',
      title: 'Upfront Flat-Rate Pricing',
      description:
        'Know the price before work begins.',
    },
    {
      icon: 'star',
      title: '5-Star Service',
      description:
        'Customer satisfaction is our priority.',
    },
  ],

  // ----------------------------------------------------------
  // SERVICES
  // ----------------------------------------------------------

  services: [
    {
      id: 'emergency-plumbing',
      name: 'Emergency Plumbing',
      shortDescription:
        'Fast response for unexpected plumbing problems.',
      description:
        'Professional emergency plumbing services for burst ' +
        'pipes, major leaks, overflowing fixtures and other ' +
        'urgent plumbing issues.',
      category: 'emergency',
      icon: 'wrench',
      startingPrice: 99,
      priceLabel: 'Service call from $99',
      featured: true,
      emergencyAvailable: true,
      image:
        'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39' +
        '?auto=format&fit=crop&w=800&q=80',
    },

    {
      id: 'drain-cleaning',
      name: 'Drain Cleaning',
      shortDescription:
        'Clear stubborn clogs and restore proper drainage.',
      description:
        'Professional drain cleaning for kitchen sinks, bathroom ' +
        'drains, showers and main sewer lines.',
      category: 'plumbing',
      icon: 'droplets',
      startingPrice: 89,
      priceLabel: 'Starting at $89',
      featured: true,
      emergencyAvailable: true,
      image:
        'https://images.unsplash.com/photo-1620626011761-996317b8d101' +
        '?auto=format&fit=crop&w=800&q=80',
    },

    {
      id: 'water-heater',
      name: 'Water Heater Repair',
      shortDescription:
        'Reliable hot water heater repair and replacement.',
      description:
        'Troubleshooting, maintenance, repair and replacement ' +
        'of traditional and tankless water heaters.',
      category: 'plumbing',
      icon: 'flame',
      startingPrice: 129,
      priceLabel: 'Starting at $129',
      featured: false,
      emergencyAvailable: true,
      image:
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea' +
        '?auto=format&fit=crop&w=800&q=80',
    },

    {
      id: 'ac-repair',
      name: 'AC Repair',
      shortDescription:
        'Get your air conditioning running again.',
      description:
        'Air conditioning diagnostics, refrigerant leak detection, ' +
        'component replacement and system troubleshooting.',
      category: 'hvac',
      icon: 'snowflake',
      startingPrice: 89,
      priceLabel: 'Diagnostic from $89',
      featured: true,
      emergencyAvailable: true,
      image:
        'https://images.unsplash.com/photo-1631545806609-40c6a3d4e1f5' +
        '?auto=format&fit=crop&w=800&q=80',
    },

    {
      id: 'ac-installation',
      name: 'AC Installation',
      shortDescription:
        'Energy-efficient cooling systems for your home.',
      description:
        'Professional air conditioning installation and replacement ' +
        'with recommendations based on your home and cooling needs.',
      category: 'hvac',
      icon: 'thermometer',
      startingPrice: 2999,
      priceLabel: 'Estimates from $2,999',
      featured: false,
      emergencyAvailable: false,
      image:
        'https://images.unsplash.com/photo-1621905252507-b35492cc74b4' +
        '?auto=format&fit=crop&w=800&q=80',
    },

    {
      id: 'heating-repair',
      name: 'Heating Repair',
      shortDescription:
        'Stay warm with dependable heating system repairs.',
      description:
        'Furnace diagnostics, heating system maintenance and repairs ' +
        'to keep your home comfortable during colder months.',
      category: 'hvac',
      icon: 'wind',
      startingPrice: 99,
      priceLabel: 'Diagnostic from $99',
      featured: false,
      emergencyAvailable: true,
      image:
        'https://images.unsplash.com/photo-1631545806609-40c6a3d4e1f5' +
        '?auto=format&fit=crop&w=800&q=80',
    },
  ],

  // ----------------------------------------------------------
  // CUSTOMER REVIEWS
  // ----------------------------------------------------------

  // DEMO DATA: Replace with genuine customer reviews
  // and verified Google review URLs before publication.

  reviews: [
    {
      id: 'review-1',
      author: 'Michael R.',
      location: 'Austin, TX',
      rating: 5,
      date: '2026-09-12',
      text:
        'Our AC stopped working in the middle of a hot Texas ' +
        'afternoon. The technician arrived quickly, explained ' +
        'the issue and got everything running again.',
      source: 'Google',
      verified: false,
    },

    {
      id: 'review-2',
      author: 'Sarah T.',
      location: 'Round Rock, TX',
      rating: 5,
      date: '2026-08-24',
      text:
        'Excellent plumbing service! They found the leak quickly, ' +
        'gave us a clear estimate and completed the repair ' +
        'without any surprises.',
      source: 'Google',
      verified: false,
    },

    {
      id: 'review-3',
      author: 'James W.',
      location: 'Cedar Park, TX',
      rating: 5,
      date: '2026-07-18',
      text:
        'Professional, friendly and straightforward. The water ' +
        'heater replacement was completed efficiently. ' +
        'Very happy with the experience.',
      source: 'Google',
      verified: false,
    },
  ],

  // ----------------------------------------------------------
  // SERVICE AREAS
  // ----------------------------------------------------------

  serviceAreas: [
    {
      name: 'Austin',
      slug: 'austin',
      zipCodes: [
        '78701',
        '78702',
        '78703',
        '78704',
        '78705',
        '78741',
        '78745',
        '78748',
    ],
      description:
        'Residential plumbing and HVAC services throughout Austin.',
    },

    {
      name: 'Round Rock',
      slug: 'round-rock',
      zipCodes: [
        '78664',
        '78665',
        '78681',
      ],
      description:
        'Professional plumbing and cooling services in Round Rock.',
    },

    {
      name: 'Cedar Park',
      slug: 'cedar-park',
      zipCodes: [
        '78613',
        '78630',
      ],
      description:
        'Reliable home repair and HVAC services in Cedar Park.',
    },

    {
      name: 'Pflugerville',
      slug: 'pflugerville',
      zipCodes: [
        '78660',
        '78691',
      ],
      description:
        'Fast plumbing and air conditioning service in Pflugerville.',
    },

    {
      name: 'Lakeway',
      slug: 'lakeway',
      zipCodes: [
        '78734',
        '78738',
      ],
      description:
        'Plumbing and HVAC solutions for Lakeway homeowners.',
    },

    {
      name: 'Georgetown',
      slug: 'georgetown',
      zipCodes: [
        '78626',
        '78628',
        '78633',
      ],
      description:
        'Residential plumbing and HVAC support in Georgetown.',
    },
  ],

  // ----------------------------------------------------------
  // LEAD FORM
  // ----------------------------------------------------------

  form: {
    title: 'Request a Service',
    subtitle:
      'Tell us what you need. Our team will get back to you shortly.',

    submitLabel: 'Request Service',

    successMessage:
      'Thank you! Your request has been received.',

    privacyText:
      'Your information is kept private and will only be used ' +
      'to respond to your service request.',

    consentText:
      'By submitting this form, you agree to receive calls and ' +
      'text messages (SMS) from Lone Star Plumbing & Cooling ' +
      'regarding your service request. Message and data rates ' +
      'may apply. Message frequency varies. Reply STOP to opt out. ' +
      'Consent is not a condition of purchase.',

    fields: {
      name: true,
      phone: true,
      email: true,
      service: true,
      message: true,
      preferredDate: false,
    },
  },

  // ----------------------------------------------------------
  // CALLS TO ACTION
  // ----------------------------------------------------------

  cta: {
    primaryLabel: 'Request Service',
    secondaryLabel: 'Explore Our Services',
    emergencyLabel: 'Need Emergency Help?',
    phoneLabel: 'Call Now',
  },
};

// ============================================================
// CONVENIENCE HELPERS
// ============================================================

/**
 * Returns the complete business address.
 */
export const getFullAddress = (): string => {
  const { address } = site.business;

  return [
    address.street,
    address.city,
    address.stateCode,
    address.zip,
    address.country,
  ].join(', ');
};

/**
 * Returns the formatted full business name.
 */
export const getBusinessName = (): string =>
  site.business.branding.name;

/**
 * Returns a clickable telephone URL.
 */
export const getPhoneHref = (): string =>
  `tel:${site.business.contact.phone}`;

/**
 * Returns the emergency telephone URL.
 */
export const getEmergencyPhoneHref = (): string =>
  `tel:${site.business.contact.emergencyPhone}`;

/**
 * Returns a service by its unique ID.
 */
export const getServiceById = (
  id: string,
): Service | undefined =>
  site.services.find((service) => service.id === id);

/**
 * Returns featured services.
 */
export const getFeaturedServices = (): Service[] =>
  site.services.filter((service) => service.featured);

/**
 * Returns services belonging to a category.
 */
export const getServicesByCategory = (
  category: ServiceCategory,
): Service[] =>
  site.services.filter(
    (service) => service.category === category,
  );

/**
 * Returns services available for emergencies.
 */
export const getEmergencyServices = (): Service[] =>
  site.services.filter(
    (service) => service.emergencyAvailable,
  );

/**
 * Returns the formatted business opening hours.
 */
export const getBusinessHours = (): BusinessHours =>
  site.business.hours;

/**
 * Returns a complete SEO title.
 */
export const getSeoTitle = (
  pageTitle?: string,
): string => {
  if (!pageTitle) {
    return `${site.seo.title} | ${site.business.branding.name}`;
  }

  return site.seo.titleTemplate.replace(
    '%s',
    pageTitle,
  );
};

/**
 * Returns a canonical URL for a specific page.
 */
export const getCanonicalUrl = (
  pathname = '/',
): string => {
  const baseUrl = site.seo.canonicalUrl.replace(/\/$/, '');
  const normalizedPath = pathname.startsWith('/')
    ? pathname
    : `/${pathname}`;

  return `${baseUrl}${normalizedPath}`;
};

/**
 * Returns the selected CSS theme.
 */
export const getTheme = (): ThemeName =>
  site.business.branding.theme;

/**
 * Returns a formatted price in USD.
 */
export const formatPrice = (
  price: number,
): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);

/**
 * Returns a rating formatted for display.
 */
export const getFormattedRating = (): string =>
  `${site.business.rating.value.toFixed(1)} / ${site.business.rating.maxValue}`;

/**
 * Returns the service area names.
 */
export const getServiceAreaNames = (): string[] =>
  site.serviceAreas.map((area) => area.name);
