/**
 * ============================================================================
 *  SINGLE-FILE WEBSITE CONTENT EDITOR (EDIT TEXT / MATTER HERE ONLY)
 * ============================================================================
 *  Whenever you want to update any heading, description, phone number,
 *  package, or testimonial on the website, edit ONLY this file.
 *  Other application and layout files will automatically display your updates
 *  without being disturbed.
 * ============================================================================
 */

import type { EnsembleTier, EventCategory } from '../types/booking';

export interface SiteEnsembleItem {
  id: EnsembleTier;
  indexLabel: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  imageAlt: string;
  defaultCount: number;
  highlights: string[];
}

export interface SitePackageItem {
  id: string;
  name: string;
  category: EventCategory;
  ensembleTier: EnsembleTier;
  musicianCount: number;
  durationHours: number;
  summary: string;
  inclusions: string[];
  featured?: boolean;
}

export interface SiteTestimonialItem {
  name: string;
  role: string;
  city: string;
  quote: string;
  metric: string;
}

export const SITE_CONTENT = {
  // 1. Brand & Contact Details
  brandName: 'SONAY B SPY Baja & Band',
  ownerAdminEmail: '9505514611a@gmail.com',
  contactPhones: ['9490521725', '9550140755', '9581724524'] as readonly string[],
  // Internal WhatsApp destination for Get Call form (kept hidden from page text)
  whatsappDestinationId: '919133696947',
  pricingBasisLabel: 'Quote Based on Event',

  // 2. Navigation Bar Labels
  nav: {
    ensembles: 'Band & Baja',
    packages: 'Packages',
    quote: 'Get Quote',
    showcase: 'Past Events',
    orderDesk: 'Order Desk',
    primaryCta: 'Get Call / Book',
  },

  // 3. Hero Section Text
  hero: {
    kicker: 'Separate Band · Separate Baja · All Events · Event-Based Pricing',
    headline: 'SONAY B SPY Baja & Band for Every Celebration',
    description:
      'Book our uniformed Brass Band or our dedicated Baja troupe separately for Wedding Baraats, Receptions, Birthdays, Festivals, and All Events. Rates are quoted directly based on your event date, location, and troupe size.',
    primaryCta: 'Get Call & Event Quote',
    secondaryCta: 'Compare Band vs. Baja',
    helplineTitle: 'Direct Booking Helpline (All Events):',
    image: '/src/assets/images/hero_royal_band_1797145319214.jpg',
    imageAlt: 'SONAY B SPY Baja and Band performing in ceremonial uniforms at a wedding courtyard',
    imageCaptionTitle: 'SONAY B SPY Band & Separate Baja Units',
    imageCaptionText: 'Submit the Get Call form to receive a custom rate directly on WhatsApp',
    stats: [
      { value: 'Band / Baja', label: 'Booked separately so you choose exactly what your event needs' },
      { value: '11–51', label: 'Uniformed musicians per troupe' },
      { value: '45 min', label: 'Early on-site arrival before event cue' },
      { value: 'Event Quote', label: 'Rates customized directly for your event & date' },
    ],
  },

  // 4. Separate Band & Baja Services
  ensemblesSection: {
    kicker: 'Two Separate Divisions — Never Mixed',
    headline: 'Choose Band or Baja Independently for Your Event',
    helplineBannerKicker: 'Direct Event Quotes & Booking Helpline',
    helplineBannerTitle: 'Exact Amount Given Based on Your Event Details',
    helplineBannerText:
      'Call directly or submit the Get Call form below—your details reach our booking coordinator immediately on WhatsApp.',
    items: [
      {
        id: 'band',
        indexLabel: '01.',
        title: 'SONAY B SPY Band',
        subtitle: 'Uniformed Brass Band · Trumpets · Clarinets · Euphoniums · Drums',
        description:
          'Dedicated uniformed brass band troupes booked independently for Wedding Baraats, Receptions, Corporate Openings, and All Events. Quoted strictly based on your event date, venue, and artist strength.',
        image: '/src/assets/images/service_brass_baja_1797145319149.jpg',
        imageAlt: 'SONAY B SPY uniformed brass band musicians playing trumpets and drums at dusk',
        defaultCount: 21,
        highlights: [
          'Tailored crimson, ivory, or royal gold band uniforms',
          'Dedicated Band Master coordinating music cues with your family',
          'Custom song lineup tailored for weddings and grand entries',
        ],
      },
      {
        id: 'baja',
        indexLabel: '02.',
        title: 'SONAY B SPY Baja',
        subtitle: 'Traditional Baja Troupe · Percussion · Ceremonial Horns',
        description:
          'Dedicated Baja troupe booked separately from our brass band for lively Baraats, family functions, birthdays, festivals, and public processions. Pricing is shared directly based on your event.',
        image: '/src/assets/images/showcase_royal_chariot_1797145319495.jpg',
        imageAlt: 'SONAY B SPY Baja troupe performing during an evening wedding procession',
        defaultCount: 16,
        highlights: [
          'High-energy traditional Baja rhythm built for processions',
          'Uniformed musicians arriving 45 minutes ahead of schedule',
          'Available separately for weddings, festivals, and all events',
        ],
      },
    ] as SiteEnsembleItem[],
  },

  // 5. Packages Section
  packagesSection: {
    kicker: 'Separate Band & Baja Options',
    headline: 'Select Band Only or Baja Only for All Events',
    items: [
      {
        id: 'pkg-band-16',
        name: 'SONAY B SPY Standard Band (16 Artists)',
        category: 'Reception & Engagement',
        ensembleTier: 'band',
        musicianCount: 16,
        durationHours: 3,
        summary: 'Dedicated 16-piece uniformed brass band unit for engagements, receptions, and banquet welcomes.',
        inclusions: [
          '16 uniformed SONAY B SPY Band musicians',
          'Dedicated Band Master on site',
          'Quote confirmed directly based on your event date & venue',
        ],
      },
      {
        id: 'pkg-band-31',
        name: 'SONAY B SPY Royal Band (31 Artists)',
        category: 'Wedding Baraat',
        ensembleTier: 'band',
        musicianCount: 31,
        durationHours: 4,
        summary: 'Full-strength 31-musician uniformed brass band troupe for grand wedding Baraats and processions.',
        inclusions: [
          '31 uniformed Band artists + senior Band Master',
          '45-minute early on-site reporting guarantee',
          'Quote confirmed directly based on your event route & hours',
        ],
        featured: true,
      },
      {
        id: 'pkg-band-all-events',
        name: 'SONAY B SPY All-Events Brass Band',
        category: 'Corporate & All Events',
        ensembleTier: 'band',
        musicianCount: 21,
        durationHours: 3,
        summary: 'Uniformed brass band unit ready for store launches, corporate events, anniversaries, and special gatherings.',
        inclusions: [
          'Uniformed SONAY B SPY Band performers',
          'Flexible repertoire matched to your occasion',
          'Quote confirmed directly based on your event schedule',
        ],
      },
      {
        id: 'pkg-baja-11',
        name: 'SONAY B SPY Classic Baja (11 Artists)',
        category: 'Birthday & Family Event',
        ensembleTier: 'baja',
        musicianCount: 11,
        durationHours: 2,
        summary: 'Dedicated 11-artist Baja troupe for birthday processions, family functions, and neighborhood celebrations.',
        inclusions: [
          '11 uniformed SONAY B SPY Baja artists',
          'Continuous live Baja performance for your event',
          'Quote confirmed directly based on your event location',
        ],
      },
      {
        id: 'pkg-baja-21',
        name: 'SONAY B SPY Wedding Baja (21 Artists)',
        category: 'Wedding Baraat',
        ensembleTier: 'baja',
        musicianCount: 21,
        durationHours: 3,
        summary: 'High-energy 21-artist Baja troupe booked independently for vibrant wedding Baraats and guest welcomes.',
        inclusions: [
          '21 uniformed Baja artists + route supervisor',
          'Synchronized procession tempo from start to gate',
          'Quote confirmed directly based on your event date & route',
        ],
        featured: true,
      },
      {
        id: 'pkg-baja-25',
        name: 'SONAY B SPY Festival Baja (25 Artists)',
        category: 'Festival & Procession',
        ensembleTier: 'baja',
        musicianCount: 25,
        durationHours: 4,
        summary: '25-artist Baja marching troupe built for festival processions, shobha yatras, and large community events.',
        inclusions: [
          '25 marching SONAY B SPY Baja performers',
          'Dedicated supervisor for full route coordination',
          'Quote confirmed directly based on your procession route',
        ],
      },
    ] as SitePackageItem[],
  },

  // 6. Configurator & Get Call Form Text
  bookingSection: {
    kicker: 'Direct WhatsApp Inquiry & Callback',
    headline: 'Choose Band or Baja & Request Your Event Quote',
    stepOneTitle: '1. Configure Band or Baja',
    stepOneDescription:
      'Select Band Only or Baja Only separately. We provide your exact rate based on your event.',
    pricingCardTitle: 'Amount Given Based on Event',
    pricingCardDescription:
      'Fill in your event details on the right and click submit—your inquiry goes directly to our WhatsApp booking desk for a quick callback and event-based quote.',
    stepTwoTitle: '2. Get Call Form',
    stepTwoBadge: 'Direct WhatsApp Callback',
    submitButtonLabel: 'Get Call — Send Inquiry via WhatsApp',
  },

  // 7. Showcase & Testimonials Text
  showcaseSection: {
    kicker: 'SONAY B SPY Dispatch Discipline',
    headline: 'How Every Band & Baja Order Runs Smoothly',
    description:
      'Every celebration runs on strict timing. Every SONAY B SPY Band or Baja order includes route planning, uniform briefing, and a dedicated Band Master supervising the troupe on site.',
    image: '/src/assets/images/showcase_royal_chariot_1797145319495.jpg',
    imageAlt: 'Evening wedding procession led by uniformed SONAY B SPY musicians',
    steps: [
      {
        title: '01. Choose Band or Baja & Share Your Event Date',
        detail:
          'Select Band Only or Baja Only, artist count, and hours online or call 9490521725 / 9550140755 / 9581724524 for your event rate.',
      },
      {
        title: '02. Song Cue & Route Briefing (48 Hours Prior)',
        detail:
          'Our Band Master confirms entry songs, procession distance, uniform shade, and reporting gate with your coordinator.',
      },
      {
        title: '03. Uniformed Arrival 45 Minutes Before Cue',
        detail:
          'Our musicians arrive assembled, tuned, and inspected 45 minutes prior to your Baraat, welcome, or event start.',
      },
    ],
    testimonialsKicker: 'Verified Client Outcomes',
    testimonialsTitle: 'Trusted by Families, Event Planners & Festival Committees',
    testimonials: [
      {
        name: 'Suresh Reddy',
        role: 'Wedding Host',
        city: 'Hyderabad',
        quote:
          'Booked the 31-piece SONAY B SPY Band for our wedding Baraat. They arrived 45 minutes early, gave us a fair event-based rate right away, and kept the entire procession lively.',
        metric: '31-Piece Band · 45 Mins Early',
      },
      {
        name: 'Anitha Kulkarni',
        role: 'Event Coordinator',
        city: 'Secunderabad',
        quote:
          'We booked their separate Baja unit for a family celebration and corporate launch. Clear pricing for our exact event and spotless uniforms on site.',
        metric: 'Dedicated Baja · Same-Week Dispatch',
      },
      {
        name: 'Ramesh Babu Naidu',
        role: 'Festival Committee Lead',
        city: 'Vijayawada',
        quote:
          'Our community procession needed a reliable Baja troupe for a 4-hour evening route. Sending our inquiry brought an immediate callback and smooth coordination.',
        metric: '25 Baja Artists · 4-Hour Route',
      },
    ] as SiteTestimonialItem[],
  },

  // 8. Frequently Asked Questions (Matches Google FAQ Schema)
  faqSection: {
    kicker: 'Common Booking Questions',
    headline: 'Band & Baja Booking Information',
    items: [
      {
        question: 'Can I book SONAY B SPY Band or Baja separately for my event?',
        answer:
          'Yes. Band and Baja are booked as two completely separate services so you can choose Band Only or Baja Only based on your exact event needs.',
      },
      {
        question: 'How are Band and Baja rates decided?',
        answer:
          'Every booking rate is quoted directly based on your event type, date, city, venue, duration, and number of artists.',
      },
      {
        question: 'Which events can I book SONAY B SPY Baja & Band for?',
        answer:
          'You can book our Band or Baja troupes for weddings, baraats, receptions, engagements, birthdays, festivals, shobha yatras, corporate openings, and all family events.',
      },
      {
        question: 'How do I get a quick call or quote for Band or Baja?',
        answer:
          'Fill out the Get Call form above to send your event details directly via WhatsApp, or call 9490521725, 9550140755, or 9581724524.',
      },
    ],
  },

  // 9. Footer Text
  footer: {
    description:
      'Separate uniformed Band and Baja troupes available for Weddings, Baraats, Receptions, Birthdays, Festivals, Corporate Launches, and All Events. Rates are given directly based on your event.',
    tagline: 'Separate Band & Baja Services · Custom Event-Based Quotes',
  },
};
