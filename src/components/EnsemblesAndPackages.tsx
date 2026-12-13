import { useState } from 'react';
import { Check, ArrowUpRight, Phone } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';
import type { EnsembleTier, EventPackage } from '../types/booking';
import { MediaFrame } from './MediaFrame';

interface EnsemblesAndPackagesProps {
  onSelectEnsemble: (tier: EnsembleTier, defaultCount: number) => void;
  onSelectPackage: (pkg: EventPackage) => void;
}

type PackageFilter = 'All' | 'band' | 'baja';

export function EnsemblesAndPackages({
  onSelectEnsemble,
  onSelectPackage,
}: EnsemblesAndPackagesProps) {
  const [activeFilter, setActiveFilter] = useState<PackageFilter>('All');
  const { ensemblesSection, packagesSection, contactPhones } = SITE_CONTENT;

  const filteredPackages =
    activeFilter === 'All'
      ? packagesSection.items
      : packagesSection.items.filter((pkg) => pkg.ensembleTier === activeFilter);

  return (
    <>
      {/* Section 2: Strictly Separate Band and Baja Offerings */}
      <section id="ensembles" className="py-16 lg:py-24 bg-white border-b border-[#DCE0DC]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#0E3B2E] mb-2">
              {ensemblesSection.kicker}
            </p>
            <h2 className="font-display text-3xl lg:text-5xl font-semibold text-[#141917] tracking-tight text-balance">
              {ensemblesSection.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {ensemblesSection.items.map((item) => (
              <article
                key={item.id}
                className="bg-[#F6F7F5] border border-[#DCE0DC] rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <MediaFrame
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    aspectClassName="aspect-[16/10]"
                  />
                  <div className="p-8">
                    {item.subtitle && (
                      <p className="text-xs font-semibold text-[#0E3B2E] mb-2">
                        {item.subtitle}
                      </p>
                    )}
                    <h3 className="font-display text-3xl font-semibold text-[#141917] mb-3 text-balance">
                      {item.indexLabel} {item.title}
                    </h3>
                    <p className="text-sm text-[#4A5450] leading-relaxed mb-6">
                      {item.description}
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#141917]">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#0E3B2E] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-8 py-5 border-t border-[#DCE0DC] bg-white flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#4A5450]">Pricing</p>
                    <p className="text-base font-semibold text-[#141917]">
                      Based on Event &amp; Troupe Size
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectEnsemble(item.id, item.defaultCount)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E3B2E] rounded-md hover:bg-[#0A2B21] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Get {item.id === 'band' ? 'Band' : 'Baja'} Quote</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Direct Call & Event-Based Pricing Strip */}
          <div className="bg-[#0E3B2E] text-white rounded-lg p-7 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#E3BA58] mb-1">
                {ensemblesSection.helplineBannerKicker}
              </p>
              <h3 className="font-display text-2xl lg:text-3xl font-semibold text-white">
                {ensemblesSection.helplineBannerTitle}
              </h3>
              <p className="text-sm text-[#D9E2DE] mt-1">
                {ensemblesSection.helplineBannerText}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 tabular-nums">
              {contactPhones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-white text-[#0E3B2E] rounded-md hover:bg-[#E3BA58] hover:text-[#141917] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0E3B2E]" aria-hidden="true" />
                  <span>{phone}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Separate Band & Baja Packages */}
      <section id="packages" className="py-16 lg:py-24 bg-[#ECEFE9] border-b border-[#DCE0DC]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-[#0E3B2E] mb-2">
                {packagesSection.kicker}
              </p>
              <h2 className="font-display text-3xl lg:text-5xl font-semibold text-[#141917] tracking-tight text-balance">
                {packagesSection.headline}
              </h2>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter between Band and Baja options"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#DCE0DC] rounded-lg"
            >
              {(
                [
                  { id: 'All', label: 'All Options' },
                  { id: 'band', label: 'Band Only' },
                  { id: 'baja', label: 'Baja Only' },
                ] as const
              ).map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option.id)}
                    className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0E3B2E] text-white'
                        : 'text-[#4A5450] hover:text-[#141917] hover:bg-[#F6F7F5]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => (
              <article
                key={pkg.id}
                className={`rounded-lg border p-7 flex flex-col justify-between transition-colors ${
                  pkg.featured
                    ? 'bg-white border-[#0E3B2E]'
                    : 'bg-white border-[#DCE0DC]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4A5450] mb-3">
                    <span className="text-[#0E3B2E] font-semibold">
                      {pkg.ensembleTier === 'band' ? 'Band Only' : 'Baja Only'} <span aria-hidden="true">·</span> {pkg.category}
                    </span>
                    <span className="tabular-nums">
                      {pkg.musicianCount} Artists <span aria-hidden="true">·</span> {pkg.durationHours} hrs
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#141917] mb-2 text-balance">
                    {pkg.name}
                  </h3>

                  <p className="text-sm text-[#4A5450] leading-relaxed mb-6">
                    {pkg.summary}
                  </p>

                  <ul className="space-y-2.5 text-sm text-[#141917] mb-8">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0E3B2E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#DCE0DC] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#4A5450]">Rate</p>
                    <p className="text-sm font-semibold text-[#141917]">
                      Based on Event
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className={`px-4 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      pkg.featured
                        ? 'bg-[#0E3B2E] text-white hover:bg-[#0A2B21]'
                        : 'bg-[#F6F7F5] text-[#141917] border border-[#DCE0DC] hover:bg-[#0E3B2E] hover:text-white hover:border-[#0E3B2E]'
                    }`}
                  >
                    Get Call for Rate
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
