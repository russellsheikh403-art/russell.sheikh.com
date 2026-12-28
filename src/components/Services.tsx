import { AudioLines, Clapperboard, Disc3, Palette, Type } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const SERVICE_ICONS = {
  commercial: Clapperboard,
  color: Palette,
  'music-video': Disc3,
  motion: Type,
  sound: AudioLines,
};

export function Services() {
  return (
    <section id="services" className="bg-[#0a0808] pt-16 sm:pt-20 pb-8">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="border border-[#341d20] bg-[#120b0c] p-6 sm:p-8 lg:p-9">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#e8d9c5] tracking-tight leading-none">
                What I Do
              </h2>
              <div className="mt-3 w-8 h-0.5 bg-[#c2413a]" aria-hidden="true" />
            </div>
            <p className="text-sm text-[#b09e90] max-w-md">
              End-to-end post-production from raw camera cards to theater-ready masters and platform cutdowns.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SERVICES.map((service) => {
              const Icon =
                SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Clapperboard;
              return (
                <article
                  key={service.id}
                  className="group bg-[#180f11] border border-[#2d181b] hover:border-[#6e2d2d] p-5 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <Icon
                      className="w-6 h-6 text-[#c2413a] mb-5 transition-transform duration-200 group-hover:scale-105"
                      strokeWidth={1.6}
                    />
                    <h3 className="font-display text-2xl font-bold text-[#e8d9c5] tracking-wide leading-tight">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#b09e90]">
                      {service.description}
                    </p>
                  </div>
                  <p className="mt-5 pt-3 border-t border-[#261417] text-xs font-mono-time text-[#8f7f73]">
                    {service.deliverable}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
