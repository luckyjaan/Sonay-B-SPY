import { ArrowRight, Phone } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';
import { MediaFrame } from './MediaFrame';

export function HeroSection() {
  const { hero, contactPhones } = SITE_CONTENT;

  return (
    <section id="top" className="border-b border-[#DCE0DC] bg-[#F6F7F5]">
      <div className="max-w-[1280px] mx-auto px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0E3B2E] mb-5">
                {hero.kicker}
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#141917] text-balance mb-6">
                {hero.headline}
              </h1>

              <p className="text-base text-[#4A5450] leading-relaxed max-w-[60ch] mb-8">
                {hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#book-order"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0E3B2E] rounded-md hover:bg-[#0A2B21] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B2E]"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#ensembles"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[#141917] hover:text-[#0E3B2E] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4"
                >
                  {hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="pt-8 mt-10 border-t border-[#DCE0DC] space-y-2.5">
              <p className="text-xs font-semibold text-[#0E3B2E] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#C49328]" aria-hidden="true" />
                <span>{hero.helplineTitle}</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm font-semibold text-[#141917] tabular-nums">
                {contactPhones.map((phone, idx) => (
                  <span key={phone} className="inline-flex items-center gap-5">
                    <a
                      href={`tel:${phone}`}
                      className="hover:text-[#0E3B2E] underline underline-offset-4 transition-colors"
                    >
                      {phone}
                    </a>
                    {idx < contactPhones.length - 1 && (
                      <span className="text-[#C8CEC8]" aria-hidden="true">/</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Full-height 16:9 / architectural hero photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-lg border border-[#DCE0DC] min-h-[320px] lg:min-h-[480px]">
              <MediaFrame
                src={hero.image}
                alt={hero.imageAlt}
                fallbackTitle={SITE_CONTENT.brandName}
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full"
                className="w-full h-full"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1C16]/90 via-[#0B1C16]/50 to-transparent p-6">
                <p className="text-xs font-semibold text-[#E3BA58] mb-1">
                  {hero.imageCaptionTitle}
                </p>
                <p className="text-sm font-medium text-white">
                  {hero.imageCaptionText}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantitative proof strip below hero split */}
        <div className="mt-12 pt-8 border-t border-[#DCE0DC] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {hero.stats.map((stat) => (
            <div key={stat.value}>
              <p className="font-display text-3xl lg:text-4xl font-semibold text-[#0E3B2E] tabular-nums">
                {stat.value}
              </p>
              <p className="text-sm text-[#4A5450] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
