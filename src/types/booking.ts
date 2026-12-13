import {
  SITE_CONTENT,
  type SiteEnsembleItem,
  type SitePackageItem,
  type SiteTestimonialItem,
} from '../config/siteContent';

export type EnsembleTier = 'band' | 'baja';

export type EventCategory =
  | 'Wedding Baraat'
  | 'Reception & Engagement'
  | 'Festival & Procession'
  | 'Birthday & Family Event'
  | 'Corporate & All Events';

export type OrderStatus = 'pending' | 'confirmed' | 'dispatched' | 'completed' | 'cancelled';

export interface BookingOrder {
  id: string;
  orderCode: string;
  customerUid: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  city: string;
  venueAddress: string;
  eventType: EventCategory;
  ensembleTier: EnsembleTier;
  packageName: string;
  musicianCount: number;
  durationHours: number;
  eventDate: string;
  addOns: string[];
  pricingBasis: string;
  notes: string;
  status: OrderStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

// Synchronized verbatim with firebase-blueprint.json & firestore.rules
export const ORDER_LIMITS = {
  orderCode: { min: 6, max: 24, pattern: /^[A-Z0-9-]+$/ },
  customerName: { min: 2, max: 80 },
  customerEmail: { min: 5, max: 120 },
  customerPhone: { min: 10, max: 20, pattern: /^[0-9+\-\s()]+$/ },
  city: { min: 2, max: 60 },
  venueAddress: { min: 3, max: 200 },
  packageName: { min: 3, max: 80 },
  musicianCount: { min: 1, max: 101 },
  durationHours: { min: 1, max: 12 },
  eventDate: { length: 10, pattern: /^\d{4}-\d{2}-\d{2}$/ },
  addOnsMax: 6,
  pricingBasis: { min: 3, max: 60 },
  notesMax: 500,
} as const;

export type EnsembleInfo = SiteEnsembleItem;
export type EventPackage = SitePackageItem;
export type Testimonial = SiteTestimonialItem;

export const BRAND_NAME = SITE_CONTENT.brandName;
export const OWNER_ADMIN_EMAIL = SITE_CONTENT.ownerAdminEmail;
export const CONTACT_PHONES = SITE_CONTENT.contactPhones;
export const WHATSAPP_FORM_WA_ID = SITE_CONTENT.whatsappDestinationId;
export const EVENT_PRICING_LABEL = SITE_CONTENT.pricingBasisLabel;
export const ENSEMBLES = SITE_CONTENT.ensemblesSection.items;
export const EVENT_PACKAGES = SITE_CONTENT.packagesSection.items;
export const TESTIMONIALS = SITE_CONTENT.showcaseSection.testimonials;
