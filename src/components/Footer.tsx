import { SITE_CONTENT } from '../config/siteContent';

interface FooterProps {
  onOpenOrderDesk: () => void;
}

export function Footer({ onOpenOrderDesk }: FooterProps) {
  const { brandName, contactPhones, whatsappDestinationId, nav, footer } = SITE_CONTENT;

  return (
    <footer className="bg-[#0E3B2E] text-white py-14 border-t border-[#0A2B21]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-white mb-3">
              {brandName}
            </p>
            <p className="text-sm text-[#D9E2DE] leading-relaxed max-w-md">
              {footer.description}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold text-[#E3BA58] mb-3">Navigation</p>
            <a href="#ensembles" className="block text-[#D9E2DE] hover:text-white transition-colors">
              {nav.ensembles}
            </a>
            <a href="#packages" className="block text-[#D9E2DE] hover:text-white transition-colors">
              {nav.packages}
            </a>
            <a href="#estimator" className="block text-[#D9E2DE] hover:text-white transition-colors">
              {nav.quote}
            </a>
            <button
              type="button"
              onClick={onOpenOrderDesk}
              className="block text-[#D9E2DE] hover:text-white transition-colors cursor-pointer"
            >
              {nav.orderDesk}
            </button>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="text-xs font-semibold text-[#E3BA58] mb-3">Direct Calling &amp; WhatsApp Desk</p>
            <div className="space-y-1.5 tabular-nums">
              {contactPhones.map((phone) => (
                <p key={phone}>
                  <a
                    href={`tel:${phone}`}
                    className="text-white hover:text-[#E3BA58] underline underline-offset-4 transition-colors"
                  >
                    Call: +91 {phone}
                  </a>
                </p>
              ))}
            </div>
            <a
              href={`https://wa.me/${whatsappDestinationId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[#E3BA58] underline underline-offset-4 hover:text-white transition-colors pt-2"
            >
              Send Inquiry on WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B9C8C2]">
          <p>&copy; {new Date().getFullYear()} {brandName}. All rights reserved.</p>
          <p>{footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
