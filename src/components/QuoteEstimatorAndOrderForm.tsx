import { useRef, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Phone, ShieldCheck } from 'lucide-react';
import type { User } from 'firebase/auth';
import { SITE_CONTENT } from '../config/siteContent';
import {
  ORDER_LIMITS,
  type BookingOrder,
  type EnsembleTier,
  type EventCategory,
} from '../types/booking';
import { createBookingOrder, signInWithGoogle } from '../lib/firebase';

interface QuoteEstimatorAndOrderFormProps {
  user: User | null;
  ensembleTier: EnsembleTier;
  onChangeEnsembleTier: (tier: EnsembleTier) => void;
  musicianCount: number;
  onChangeMusicianCount: (count: number) => void;
  durationHours: number;
  onChangeDurationHours: (hours: number) => void;
  packageName: string;
  onChangePackageName: (name: string) => void;
  eventType: EventCategory;
  onChangeEventType: (eventType: EventCategory) => void;
  onOrderCreated: (order: BookingOrder) => void;
  onOpenOrderDesk: () => void;
}

const EVENT_TYPES: EventCategory[] = [
  'Wedding Baraat',
  'Reception & Engagement',
  'Festival & Procession',
  'Birthday & Family Event',
  'Corporate & All Events',
];

const MUSICIAN_PRESETS: Record<EnsembleTier, number[]> = {
  band: [11, 16, 21, 25, 31, 41, 51],
  baja: [11, 16, 21, 25, 31],
};

interface SubmittedInquiry {
  summaryText: string;
  whatsappHref: string;
  serviceLabel: string;
  packageName: string;
  eventType: EventCategory;
  eventDate: string;
  city: string;
  venueAddress: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  musicianCount: number;
  durationHours: number;
  notes: string;
  savedOrder: BookingOrder | null;
}

export function QuoteEstimatorAndOrderForm({
  user,
  ensembleTier,
  onChangeEnsembleTier,
  musicianCount,
  onChangeMusicianCount,
  durationHours,
  onChangeDurationHours,
  packageName,
  onChangePackageName,
  eventType,
  onChangeEventType,
  onOrderCreated,
  onOpenOrderDesk,
}: QuoteEstimatorAndOrderFormProps) {
  const { bookingSection, contactPhones, whatsappDestinationId, pricingBasisLabel, brandName } =
    SITE_CONTENT;

  const [customerName, setCustomerName] = useState(user?.displayName || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [venueAddress, setVenueAddress] = useState('');
  const [eventDate, setEventDate] = useState(() => {
    const d = new Date(Date.now() + 14 * 86400000);
    return d.toISOString().split('T')[0];
  });
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [savingOnline, setSavingOnline] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<SubmittedInquiry | null>(null);
  const [copiedSlip, setCopiedSlip] = useState(false);
  const hiddenWaLinkRef = useRef<HTMLAnchorElement | null>(null);

  const presets = MUSICIAN_PRESETS[ensembleTier];
  const minMusicians = presets[0];
  const maxMusicians = presets[presets.length - 1];
  const serviceDisplayLabel = ensembleTier === 'band' ? 'Band Only' : 'Baja Only';

  function validateForm(): string | null {
    const trimmedName = customerName.trim();
    const trimmedEmail = customerEmail.trim();
    const trimmedPhone = customerPhone.trim();
    const trimmedCity = city.trim();
    const trimmedVenue = venueAddress.trim();

    if (
      trimmedName.length < ORDER_LIMITS.customerName.min ||
      trimmedName.length > ORDER_LIMITS.customerName.max
    ) {
      return `Please enter your full name (${ORDER_LIMITS.customerName.min}–${ORDER_LIMITS.customerName.max} characters).`;
    }
    if (
      trimmedEmail.length > 0 &&
      (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) ||
        trimmedEmail.length > ORDER_LIMITS.customerEmail.max)
    ) {
      return 'Please enter a valid email address.';
    }
    if (
      trimmedPhone.length < ORDER_LIMITS.customerPhone.min ||
      trimmedPhone.length > ORDER_LIMITS.customerPhone.max ||
      !ORDER_LIMITS.customerPhone.pattern.test(trimmedPhone)
    ) {
      return 'Please enter a valid 10–15 digit phone or WhatsApp number.';
    }
    if (
      trimmedCity.length < ORDER_LIMITS.city.min ||
      trimmedCity.length > ORDER_LIMITS.city.max
    ) {
      return 'Please specify the event city.';
    }
    if (
      trimmedVenue.length < ORDER_LIMITS.venueAddress.min ||
      trimmedVenue.length > ORDER_LIMITS.venueAddress.max
    ) {
      return 'Please enter the venue name or procession starting point.';
    }
    if (!ORDER_LIMITS.eventDate.pattern.test(eventDate)) {
      return 'Please select a valid event date.';
    }
    if (notes.trim().length > ORDER_LIMITS.notesMax) {
      return `Special instructions must stay under ${ORDER_LIMITS.notesMax} characters.`;
    }
    return null;
  }

  function buildOrderSummaryText(): string {
    return [
      `*${brandName} — New Get Call / Booking Inquiry*`,
      `Service Selected: ${serviceDisplayLabel}`,
      `Package: ${packageName}`,
      `Event Type: ${eventType}`,
      `Event Date: ${eventDate}`,
      `Troupe Strength: ${musicianCount} Artists (${durationHours} hrs)`,
      `Pricing: ${pricingBasisLabel}`,
      `City: ${city.trim()}`,
      `Venue: ${venueAddress.trim() || 'TBD'}`,
      `Client Name: ${customerName.trim() || 'Guest'}`,
      `Client Phone: ${customerPhone.trim() || 'TBD'}`,
      customerEmail.trim() ? `Client Email: ${customerEmail.trim()}` : '',
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  async function handleCopySlip(textToCopy?: string) {
    try {
      await navigator.clipboard.writeText(textToCopy ?? buildOrderSummaryText());
      setCopiedSlip(true);
      setTimeout(() => setCopiedSlip(false), 2500);
    } catch {
      setFormError('Could not copy automatically. Please click Send Inquiry via WhatsApp.');
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError('');

    const validationError = validateForm();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    const summaryText = buildOrderSummaryText();
    const waHref = `https://wa.me/${whatsappDestinationId}?text=${encodeURIComponent(summaryText)}`;

    if (hiddenWaLinkRef.current) {
      hiddenWaLinkRef.current.href = waHref;
      hiddenWaLinkRef.current.click();
    }

    setSubmitting(true);
    let savedOrder: BookingOrder | null = null;
    try {
      if (user && user.emailVerified && customerEmail.trim()) {
        savedOrder = await createBookingOrder(user, {
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          customerPhone: customerPhone.trim(),
          city: city.trim(),
          venueAddress: venueAddress.trim(),
          eventType,
          ensembleTier,
          packageName: packageName.trim() || `SONAY B SPY ${serviceDisplayLabel}`,
          musicianCount,
          durationHours,
          eventDate,
          addOns: [],
          notes: notes.trim(),
        });
        onOrderCreated(savedOrder);
      }
    } catch {
      // WhatsApp handoff remains primary
    } finally {
      setSubmitting(false);
    }

    setSubmittedInquiry({
      summaryText,
      whatsappHref: waHref,
      serviceLabel: serviceDisplayLabel,
      packageName: packageName.trim() || `SONAY B SPY ${serviceDisplayLabel}`,
      eventType,
      eventDate,
      city: city.trim(),
      venueAddress: venueAddress.trim(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      musicianCount,
      durationHours,
      notes: notes.trim(),
      savedOrder,
    });
  }

  async function handleSaveToOnlineOrderDesk() {
    if (!submittedInquiry) return;
    setSavingOnline(true);
    setFormError('');
    try {
      const activeUser = user ?? (await signInWithGoogle());
      if (!activeUser.emailVerified) {
        setFormError('Please sign in with a verified Google account to save online.');
        return;
      }
      const fallbackEmail = submittedInquiry.customerEmail || activeUser.email || 'guest@example.com';
      const created = await createBookingOrder(activeUser, {
        customerName: submittedInquiry.customerName,
        customerEmail: fallbackEmail,
        customerPhone: submittedInquiry.customerPhone,
        city: submittedInquiry.city,
        venueAddress: submittedInquiry.venueAddress,
        eventType: submittedInquiry.eventType,
        ensembleTier,
        packageName: submittedInquiry.packageName,
        musicianCount: submittedInquiry.musicianCount,
        durationHours: submittedInquiry.durationHours,
        eventDate: submittedInquiry.eventDate,
        addOns: [],
        notes: submittedInquiry.notes,
      });
      onOrderCreated(created);
      setSubmittedInquiry((prev) => (prev ? { ...prev, savedOrder: created } : prev));
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (!msg.includes('popup-closed-by-user')) {
        setFormError('Could not save online right now, but your WhatsApp inquiry is ready.');
      }
    } finally {
      setSavingOnline(false);
    }
  }

  const liveWhatsappHref = `https://wa.me/${whatsappDestinationId}?text=${encodeURIComponent(
    buildOrderSummaryText()
  )}`;

  return (
    <section id="estimator" className="py-16 lg:py-24 bg-[#F6F7F5] border-b border-[#DCE0DC]">
      {/* Hidden anchor for direct WhatsApp launch without displaying the WhatsApp number */}
      <a
        ref={hiddenWaLinkRef}
        href={liveWhatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      >
        WhatsApp
      </a>

      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#0E3B2E] mb-2">
            {bookingSection.kicker}
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-semibold text-[#141917] tracking-tight text-balance">
            {bookingSection.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 columns: Separate Band or Baja Configurator */}
          <div className="lg:col-span-5 bg-white border border-[#DCE0DC] rounded-lg p-7 lg:p-8 space-y-7">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#141917] mb-1">
                {bookingSection.stepOneTitle}
              </h3>
              <p className="text-xs text-[#4A5450]">
                {bookingSection.stepOneDescription}
              </p>
            </div>

            {/* Strictly Separate Band vs Baja Selection */}
            <div>
              <span className="block text-xs font-semibold text-[#141917] mb-2.5">
                Select Service (Kept Separate)
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    { id: 'band' as const, label: 'Band Only', sub: 'Brass Band Troupe' },
                    { id: 'baja' as const, label: 'Baja Only', sub: 'Traditional Baja Troupe' },
                  ] as const
                ).map((tier) => {
                  const active = ensembleTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        onChangeEnsembleTier(tier.id);
                        const presetDefault =
                          SITE_CONTENT.ensemblesSection.items.find((e) => e.id === tier.id)
                            ?.defaultCount ?? 21;
                        onChangeMusicianCount(presetDefault);
                        onChangePackageName(`SONAY B SPY ${tier.label} (${presetDefault} Artists)`);
                      }}
                      className={`p-3.5 rounded-md border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0E3B2E] text-white border-[#0E3B2E]'
                          : 'bg-[#F6F7F5] text-[#141917] border-[#DCE0DC] hover:border-[#0E3B2E]'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{tier.label}</span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          active ? 'text-[#D9E2DE]' : 'text-[#4A5450]'
                        }`}
                      >
                        {tier.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Musician Count */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="musician-count-range"
                  className="text-xs font-semibold text-[#141917]"
                >
                  Number of Artists
                </label>
                <span className="text-sm font-semibold text-[#0E3B2E] tabular-nums">
                  {musicianCount} Artists
                </span>
              </div>
              <input
                id="musician-count-range"
                type="range"
                min={minMusicians}
                max={maxMusicians}
                value={Math.min(maxMusicians, Math.max(minMusicians, musicianCount))}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  onChangeMusicianCount(val);
                  onChangePackageName(`SONAY B SPY ${serviceDisplayLabel} (${val} Artists)`);
                }}
                className="w-full accent-[#0E3B2E] cursor-pointer mb-2.5"
              />
              <div className="flex flex-wrap gap-1.5">
                {presets.map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => {
                      onChangeMusicianCount(count);
                      onChangePackageName(`SONAY B SPY ${serviceDisplayLabel} (${count} Artists)`);
                    }}
                    className={`px-2.5 py-1 text-xs font-semibold rounded border tabular-nums cursor-pointer transition-colors ${
                      musicianCount === count
                        ? 'bg-[#0E3B2E] text-white border-[#0E3B2E]'
                        : 'bg-[#F6F7F5] text-[#4A5450] border-[#DCE0DC] hover:border-[#0E3B2E]'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            {/* Performance Duration */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-[#141917]">
                  Event Duration
                </span>
                <span className="text-sm font-semibold text-[#141917] tabular-nums">
                  {durationHours} Hours
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[2, 3, 4, 5, 6].map((hrs) => (
                  <button
                    key={hrs}
                    type="button"
                    onClick={() => onChangeDurationHours(hrs)}
                    className={`py-2 text-xs font-semibold rounded-md border tabular-nums cursor-pointer transition-colors ${
                      durationHours === hrs
                        ? 'bg-[#0E3B2E] text-white border-[#0E3B2E]'
                        : 'bg-[#F6F7F5] text-[#141917] border-[#DCE0DC] hover:border-[#0E3B2E]'
                    }`}
                  >
                    {hrs}h
                  </button>
                ))}
              </div>
            </div>

            {/* Event-Based Pricing Notice */}
            <div className="bg-[#0E3B2E] text-white rounded-lg p-6">
              <p className="text-xs font-semibold text-[#E3BA58] mb-1">
                {serviceDisplayLabel} · {musicianCount} Artists · {durationHours} Hours
              </p>
              <p className="font-display text-2xl font-semibold text-white mb-2">
                {bookingSection.pricingCardTitle}
              </p>
              <p className="text-xs text-[#D9E2DE] leading-relaxed mb-4">
                {bookingSection.pricingCardDescription}
              </p>
              <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#D9E2DE] tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3 h-3 text-[#E3BA58]" aria-hidden="true" />
                  Call:
                </span>
                {contactPhones.map((phone) => (
                  <a key={phone} href={`tel:${phone}`} className="hover:text-white underline underline-offset-2">
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right 7 columns: Direct Get Call & WhatsApp Form */}
          <div
            id="book-order"
            className="lg:col-span-7 bg-white border border-[#DCE0DC] rounded-lg p-7 lg:p-9"
          >
            {submittedInquiry ? (
              <div className="py-2 space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0E3B2E] mb-2">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Inquiry Ready on WhatsApp</span>
                  </div>
                  <h3 className="font-display text-3xl lg:text-4xl font-semibold text-[#141917] mb-2">
                    Your {submittedInquiry.serviceLabel} Details Are Ready
                  </h3>
                  <p className="text-sm text-[#4A5450] leading-relaxed">
                    Your event details have been sent to our WhatsApp coordinator. If WhatsApp did not open automatically, click the button below to open your pre-filled chat immediately, or call us directly at <span className="tabular-nums font-semibold text-[#141917]">{contactPhones.join(' / ')}</span>.
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-[#F6F7F5] border border-[#DCE0DC] rounded-md text-sm">
                  <div>
                    <dt className="text-xs text-[#4A5450]">Service &amp; Package</dt>
                    <dd className="font-semibold text-[#141917] mt-0.5">
                      {submittedInquiry.serviceLabel} — {submittedInquiry.packageName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4A5450]">Pricing</dt>
                    <dd className="font-semibold text-[#0E3B2E] mt-0.5">
                      {pricingBasisLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4A5450]">Event &amp; Date</dt>
                    <dd className="font-semibold text-[#141917] mt-0.5 tabular-nums">
                      {submittedInquiry.eventType} · {submittedInquiry.eventDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4A5450]">Location</dt>
                    <dd className="font-semibold text-[#141917] mt-0.5">
                      {submittedInquiry.city} — {submittedInquiry.venueAddress}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={submittedInquiry.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0E3B2E] text-white rounded-md hover:bg-[#0A2B21] transition-colors"
                  >
                    <span>Send Inquiry on WhatsApp</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopySlip(submittedInquiry.summaryText)}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold border border-[#DCE0DC] text-[#141917] rounded-md hover:border-[#0E3B2E] cursor-pointer"
                  >
                    {copiedSlip ? (
                      <>
                        <Check className="w-4 h-4 text-[#0E3B2E]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>

                  {submittedInquiry.savedOrder ? (
                    <button
                      type="button"
                      onClick={onOpenOrderDesk}
                      className="px-4 py-3 text-sm font-semibold bg-[#ECEFE9] text-[#141917] rounded-md hover:bg-[#DCE0DC] cursor-pointer"
                    >
                      View Saved Order
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={savingOnline}
                      onClick={handleSaveToOnlineOrderDesk}
                      className="px-4 py-3 text-sm font-medium border border-[#DCE0DC] text-[#4A5450] rounded-md hover:border-[#0E3B2E] hover:text-[#141917] cursor-pointer disabled:opacity-60"
                    >
                      {savingOnline ? 'Saving...' : 'Also Save to Order Desk'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setSubmittedInquiry(null)}
                    className="px-3 py-3 text-sm font-medium text-[#4A5450] hover:text-[#141917] cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="border-b border-[#DCE0DC] pb-5 flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl lg:text-3xl font-semibold text-[#141917]">
                      {bookingSection.stepTwoTitle}
                    </h3>
                    <p className="text-xs text-[#4A5450] mt-1">
                      Selected: <strong className="text-[#0E3B2E]">{serviceDisplayLabel}</strong> ·{' '}
                      <span>{packageName}</span> ·{' '}
                      <span className="tabular-nums">{musicianCount} Artists</span>
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#0E3B2E]">
                    {bookingSection.stepTwoBadge}
                  </span>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="customer-name"
                      className="block text-xs font-semibold text-[#141917] mb-1.5"
                    >
                      Your Full Name
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      maxLength={ORDER_LIMITS.customerName.max}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g., Suresh Reddy"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F6F7F5] border border-[#DCE0DC] rounded-md text-[#141917] placeholder:text-[#868E8A] focus:outline-none focus:border-[#0E3B2E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="customer-phone"
                      className="block text-xs font-semibold text-[#141917] mb-1.5"
                    >
                      Your Phone / WhatsApp Number
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      required
                      maxLength={ORDER_LIMITS.customerPhone.max}
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98480 12345"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F6F7F5] border border-[#DCE0DC] rounded-md text-[#141917] placeholder:text-[#868E8A] tabular-nums focus:outline-none focus:border-[#0E3B2E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="customer-email"
                      className="block text-xs font-semibold text-[#141917] mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="customer-email"
                      type="email"
                      maxLength={ORDER_LIMITS.customerEmail.max}
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F6F7F5] border border-[#DCE0DC] rounded-md text-[#141917] placeholder:text-[#868E8A] focus:outline-none focus:border-[#0E3B2E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="event-date"
                      className="block text-xs font-semibold text-[#141917] mb-1.5"
                    >
                      Event Date
                    </label>
                    <input
                      id="event-date"
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F6F7F5] border border-[#DCE0DC] rounded-md text-[#141917] tabular-nums focus:outline-none focus:border-[#0E3B2E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="event-type"
                      className="block text-xs font-semibold text-[#141917] mb-1.5"
                    >
                      Event Type (All Events)
                    </label>
                    <select
                      id="event-type"
                      value={eventType}
                      onChange={(e) => onChangeEventType(e.target.value as EventCategory)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F6F7F5] border border-[#DCE0DC] rounded-md text-[#141917] focus:outline-none focus:border-[#0E3B2E]"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="event-city"
                      className="block text-xs font-semibold text-[#141917] mb-1.5"
                    >
                      City
                    </label>
                    <input
                      id="event-city"
                      type="text"
                      required
                      maxLength={ORDER_LIMITS.city.max}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Hyderabad, Secunderabad, Vijayawada..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F6F7F5] border border-[#DCE0DC] rounded-md text-[#141917] placeholder:text-[#868E8A] focus:outline-none focus:border-[#0E3B2E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="venue-address"
                    className="block text-xs font-semibold text-[#141917] mb-1.5"
                  >
                    Venue / Function Hall / Procession Starting Point
                  </label>
                  <input
                    id="venue-address"
                    type="text"
                    required
                    maxLength={ORDER_LIMITS.venueAddress.max}
                    value={venueAddress}
                    onChange={(e) => setVenueAddress(e.target.value)}
                    placeholder="e.g., Convention Hall Gate 2, Main Road"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F7F5] border border-[#DCE0DC] rounded-md text-[#141917] placeholder:text-[#868E8A] focus:outline-none focus:border-[#0E3B2E]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="order-notes"
                      className="block text-xs font-semibold text-[#141917]"
                    >
                      Event Timing, Uniform Color or Special Requests (Optional)
                    </label>
                    <span className="text-xs text-[#4A5450] tabular-nums">
                      {notes.length}/{ORDER_LIMITS.notesMax}
                    </span>
                  </div>
                  <textarea
                    id="order-notes"
                    rows={3}
                    maxLength={ORDER_LIMITS.notesMax}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred uniform shade, event start time, or specific song requests..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F7F5] border border-[#DCE0DC] rounded-md text-[#141917] placeholder:text-[#868E8A] focus:outline-none focus:border-[#0E3B2E]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0E3B2E] rounded-md hover:bg-[#0A2B21] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      {submitting
                        ? 'Sending Details...'
                        : bookingSection.submitButtonLabel}
                    </span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopySlip()}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 text-xs font-semibold text-[#4A5450] hover:text-[#141917] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedSlip ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0E3B2E]" aria-hidden="true" />
                        <span>Details Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
