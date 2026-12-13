import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';

interface HeaderProps {
  onOpenOrderDesk: () => void;
  orderCount: number;
}

export function Header({ onOpenOrderDesk, orderCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F6F7F5]/95 backdrop-blur-md border-b border-[#DCE0DC]">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#141917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E3B2E]"
        >
          {SITE_CONTENT.brandName}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5450]"
        >
          <a
            href="#ensembles"
            className="hover:text-[#0E3B2E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {SITE_CONTENT.nav.ensembles}
          </a>
          <a
            href="#packages"
            className="hover:text-[#0E3B2E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {SITE_CONTENT.nav.packages}
          </a>
          <a
            href="#estimator"
            className="hover:text-[#0E3B2E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {SITE_CONTENT.nav.quote}
          </a>
          <a
            href="#showcase"
            className="hover:text-[#0E3B2E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {SITE_CONTENT.nav.showcase}
          </a>
          <button
            type="button"
            onClick={onOpenOrderDesk}
            className="hover:text-[#0E3B2E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer tabular-nums"
          >
            {orderCount > 0 ? `${SITE_CONTENT.nav.orderDesk} (${orderCount})` : SITE_CONTENT.nav.orderDesk}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#book-order"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0E3B2E] rounded-md hover:bg-[#0A2B21] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B2E]"
          >
            {SITE_CONTENT.nav.primaryCta}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141917] border border-[#DCE0DC] rounded-md bg-white cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#DCE0DC] px-6 py-4 space-y-2">
          <a
            href="#ensembles"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-[#141917]"
          >
            {SITE_CONTENT.nav.ensembles}
          </a>
          <a
            href="#packages"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-[#141917]"
          >
            {SITE_CONTENT.nav.packages}
          </a>
          <a
            href="#estimator"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-[#141917]"
          >
            {SITE_CONTENT.nav.quote}
          </a>
          <a
            href="#showcase"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-[#141917]"
          >
            {SITE_CONTENT.nav.showcase}
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenOrderDesk();
            }}
            className="block w-full text-left py-2.5 text-sm font-medium text-[#141917] tabular-nums"
          >
            {orderCount > 0 ? `${SITE_CONTENT.nav.orderDesk} (${orderCount})` : SITE_CONTENT.nav.orderDesk}
          </button>
          <div className="pt-2">
            <a
              href="#book-order"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-5 py-3 text-sm font-semibold text-white bg-[#0E3B2E] rounded-md"
            >
              {SITE_CONTENT.nav.primaryCta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
