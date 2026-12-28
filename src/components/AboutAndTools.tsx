import { useState } from 'react';
import { ChevronLeft, ChevronRight, MonitorPlay, Quote } from 'lucide-react';
import { EDITOR_PROFILE, TESTIMONIALS, TOOLS } from '../data/portfolioData';

export function AboutAndTools() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const activeTestimonial = TESTIMONIALS[quoteIdx];

  const handlePrev = () =>
    setQuoteIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const handleNext = () => setQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section className="bg-[#0a0808] py-8 sm:py-10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pb-12 sm:pb-14 border-b border-[#341d20]">
          {/* Left: About Me with Grading Suite Photo */}
          <div
            id="about"
            className="lg:col-span-6 lg:pr-8 lg:border-r lg:border-[#261417] flex flex-col scroll-mt-24"
          >
            <div className="mb-7">
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#e8d9c5] leading-none">
                About Me
              </h2>
              <div className="mt-3 w-8 h-0.5 bg-[#c2413a]" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-6 flex-1">
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#3a1f22] bg-[#070505]">
                  {!imgFailed ? (
                    <img
                      src={EDITOR_PROFILE.aboutImage}
                      alt="Russell Sheikh working at his video editing desk in low-key monochrome lighting"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#180f11] text-[#b09e90] p-4 text-center">
                      <MonitorPlay className="w-8 h-8 text-[#c2413a] mb-2" />
                      <span className="text-xs font-medium">Russell Sheikh · Editing Suite</span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0a0808]/60 to-transparent"
                  />
                </div>
                <p className="mt-2.5 text-xs font-mono-time text-[#8f7f73]">
                  {EDITOR_PROFILE.name} · Editing Suite
                </p>
              </div>

              <div className="flex flex-col justify-between gap-5">
                <div className="space-y-3.5 text-[14.5px] leading-relaxed text-[#b09e90]">
                  <p className="text-[#e8d9c5]/95">{EDITOR_PROFILE.aboutParagraph1}</p>
                  <p>{EDITOR_PROFILE.aboutParagraph2}</p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 pt-4 border-t border-[#261417]">
                  {EDITOR_PROFILE.traits.map((trait) => (
                    <li
                      key={trait}
                      className="flex items-center gap-2 text-sm text-[#e8d9c5]/90"
                    >
                      <span className="text-[#c2413a] text-xs select-none" aria-hidden="true">
                        /
                      </span>
                      <span>{trait}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Tools I Use + Attributable Client Feedback */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <div className="mb-7">
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#e8d9c5] leading-none">
                  Tools I Use
                </h2>
                <div className="mt-3 w-8 h-0.5 bg-[#c2413a]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TOOLS.map((tool) => (
                  <div
                    key={tool.abbr}
                    className="bg-[#160e10] border border-[#2d181b] hover:border-[#6e2d2d] p-4 flex flex-col items-center text-center transition-colors"
                  >
                    <div
                      className="w-12 h-12 rounded-sm bg-[#0f090a] border border-[#3a1f22] flex items-center justify-center font-display text-2xl font-extrabold tracking-wide mb-3"
                      style={{ color: tool.accent }}
                    >
                      {tool.abbr}
                    </div>
                    <span className="text-xs font-semibold text-[#e8d9c5] leading-tight">
                      {tool.name}
                    </span>
                    <span className="text-[11px] text-[#8f7f73] mt-1 leading-tight">
                      {tool.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Client Praise Switcher */}
            <div className="bg-[#140d0e] border border-[#341d20] p-6 sm:p-7 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4 mb-4">
                <Quote className="w-6 h-6 text-[#c2413a] shrink-0" aria-hidden="true" />
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-mono-time text-[#8f7f73] mr-1">
                    {String(quoteIdx + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous client quote"
                    className="w-9 h-9 border border-[#341d20] hover:border-[#c2413a] text-[#e8d9c5] flex items-center justify-center rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2413a]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next client quote"
                    className="w-9 h-9 border border-[#341d20] hover:border-[#c2413a] text-[#e8d9c5] flex items-center justify-center rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2413a]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <blockquote className="text-[15px] leading-relaxed text-[#e8d9c5]/92 min-h-[4.5rem]">
                “{activeTestimonial.quote}”
              </blockquote>

              <div className="mt-5 pt-4 border-t border-[#261417] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-semibold text-[#e8d9c5]">
                    {activeTestimonial.author}
                  </span>
                  <span className="text-[#8f7f73]">
                    {' '}· {activeTestimonial.role}, {activeTestimonial.organization}
                  </span>
                </div>
                <span className="font-mono-time text-[#c2413a]">
                  {activeTestimonial.metric}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
