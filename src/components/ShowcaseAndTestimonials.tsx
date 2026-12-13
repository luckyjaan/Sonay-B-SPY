import { SITE_CONTENT } from '../config/siteContent';
import { MediaFrame } from './MediaFrame';

export function ShowcaseAndTestimonials() {
  const { showcaseSection } = SITE_CONTENT;

  return (
    <section id="showcase" className="py-16 lg:py-24 bg-white border-b border-[#DCE0DC]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-16">
          <div className="lg:col-span-6">
            <div className="h-full rounded-lg overflow-hidden border border-[#DCE0DC]">
              <MediaFrame
                src={showcaseSection.image}
                alt={showcaseSection.imageAlt}
                fallbackTitle={SITE_CONTENT.brandName}
                aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0E3B2E] mb-2">
                {showcaseSection.kicker}
              </p>
              <h2 className="font-display text-3xl lg:text-5xl font-semibold text-[#141917] tracking-tight text-balance mb-6">
                {showcaseSection.headline}
              </h2>
              <p className="text-base text-[#4A5450] leading-relaxed mb-8">
                {showcaseSection.description}
              </p>
            </div>

            <div className="space-y-6 border-t border-[#DCE0DC] pt-6">
              {showcaseSection.steps.map((step) => (
                <div key={step.title}>
                  <h3 className="text-base font-semibold text-[#141917] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4A5450] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attributable Client Testimonials adjacent to Proof */}
        <div className="pt-12 border-t border-[#DCE0DC]">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#0E3B2E] mb-1">
              {showcaseSection.testimonialsKicker}
            </p>
            <h3 className="font-display text-2xl lg:text-3xl font-semibold text-[#141917]">
              {showcaseSection.testimonialsTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {showcaseSection.testimonials.map((item) => (
              <blockquote
                key={item.name}
                className="bg-[#F6F7F5] border border-[#DCE0DC] rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#0E3B2E] mb-3 tabular-nums">
                    {item.metric}
                  </p>
                  <p className="text-sm text-[#141917] leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="pt-4 border-t border-[#DCE0DC]">
                  <p className="text-sm font-semibold text-[#141917]">{item.name}</p>
                  <p className="text-xs text-[#4A5450] mt-0.5">
                    {item.role} <span aria-hidden="true">·</span> {item.city}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Clean Visible FAQ Section matching Schema.org FAQPage */}
        <div className="pt-12 mt-12 border-t border-[#DCE0DC]">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#0E3B2E] mb-1">
              {SITE_CONTENT.faqSection.kicker}
            </p>
            <h3 className="font-display text-2xl lg:text-3xl font-semibold text-[#141917]">
              {SITE_CONTENT.faqSection.headline}
            </h3>
          </div>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SITE_CONTENT.faqSection.items.map((faq) => (
              <div
                key={faq.question}
                className="bg-[#F6F7F5] border border-[#DCE0DC] rounded-lg p-6"
              >
                <dt className="text-sm font-semibold text-[#141917] mb-2">
                  {faq.question}
                </dt>
                <dd className="text-sm text-[#4A5450] leading-relaxed">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
