import { useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Download,
  Film,
  Layers,
  Maximize2,
  Play,
  Scissors,
  SlidersHorizontal,
} from 'lucide-react';
import {
  PROCESS_STEPS,
  REEL_PROJECTS,
  type ReelProject,
  type WorkCategory,
} from '../data/portfolioData';

const STEP_ICONS = [Compass, Layers, Scissors, SlidersHorizontal, Download];
const FILTER_CATEGORIES: WorkCategory[] = [
  'Cinematic & Ads',
  'Video Editing',
  'Graphics Design',
];

interface ProcessAndWorkProps {
  onSelectProject: (project: ReelProject) => void;
}

export function ProcessAndWork({ onSelectProject }: ProcessAndWorkProps) {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(2);
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('Cinematic & Ads');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = REEL_PROJECTS.filter(
    (project) => project.category === activeCategory
  );

  const visualProjects = filteredProjects.filter(
    (project) => Boolean(project.image || project.embedUrl)
  );
  const archiveProjects = filteredProjects.filter(
    (project) => !project.image && !project.embedUrl
  );

  return (
    <section className="bg-[#0a0808] py-8 sm:py-10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start border-t border-b border-[#341d20] py-12 sm:py-14">
          {/* Left Column: My Process (01–05 Interactive Editorial Timeline) */}
          <div
            id="process"
            className="lg:col-span-5 lg:pr-8 lg:border-r lg:border-[#261417] lg:sticky lg:top-24 flex flex-col scroll-mt-24"
          >
            <div className="mb-8">
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#e8d9c5] leading-none">
                My Process
              </h2>
              <div className="mt-3 w-8 h-0.5 bg-[#c2413a]" aria-hidden="true" />
            </div>

            <div className="relative flex-1 flex flex-col gap-2">
              {PROCESS_STEPS.map((step, idx) => {
                const Icon = STEP_ICONS[idx] ?? Scissors;
                const isActive = idx === activeStepIndex;
                const isLast = idx === PROCESS_STEPS.length - 1;

                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    aria-expanded={isActive}
                    className={`group relative text-left flex items-start gap-4 p-3 -mx-3 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2413a] ${
                      isActive ? 'bg-[#170e10]' : 'hover:bg-[#120b0c]'
                    }`}
                  >
                    {/* Step number */}
                    <span
                      className={`font-display text-3xl font-extrabold leading-none tabular-nums w-8 shrink-0 pt-2 transition-colors ${
                        isActive ? 'text-[#e05b52]' : 'text-[#9e3533] group-hover:text-[#c2413a]'
                      }`}
                    >
                      {step.number}
                    </span>

                    {/* Circular icon node + hairline connector */}
                    <div className="relative flex flex-col items-center shrink-0">
                      <span
                        className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-[#2a1214] border-[#c2413a] text-[#e8d9c5]'
                            : 'bg-[#120b0c] border-[#3a1f22] text-[#b09e90] group-hover:border-[#6e2d2d]'
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5" strokeWidth={1.6} />
                      </span>
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="w-px h-7 bg-[#2d181b] mt-2"
                        />
                      )}
                    </div>

                    {/* Step text */}
                    <div className="flex-1 min-w-0 pt-0.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl font-bold text-[#e8d9c5] tracking-wide leading-tight">
                          {step.title}
                        </h3>
                        <span className="text-[11px] font-mono-time text-[#8f7f73] whitespace-nowrap shrink-0">
                          {step.turnaround}
                        </span>
                      </div>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#b09e90]">
                        {step.summary}
                      </p>
                      {isActive && (
                        <p className="mt-2 pt-2 border-t border-[#2d181b] text-xs leading-relaxed text-[#e8d9c5]/85">
                          {step.details}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Featured Work with Category Filter & Cinema Frame Grid */}
          <div id="work" className="lg:col-span-7 flex flex-col scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#e8d9c5] leading-none">
                  Featured Work
                </h2>
                <div className="mt-3 w-8 h-0.5 bg-[#c2413a]" aria-hidden="true" />
              </div>

              <p className="text-xs font-mono-time text-[#8f7f73]">
                {filteredProjects.length}{' '}
                {filteredProjects.length === 1 ? 'project' : 'projects'}
              </p>
            </div>

            {/* Interactive Category Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap items-center gap-1.5 mb-7"
            >
              {FILTER_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2413a] ${
                      active
                        ? 'bg-[#9e2a2b] text-[#f4eadc]'
                        : 'bg-[#160e10] text-[#b09e90] hover:text-[#e8d9c5] hover:bg-[#1f1416]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Visual 2x2 Cinema Frame Showcase */}
            {visualProjects.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {visualProjects.map((project) => {
                  const hasFailed = failedImages[project.id];
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2413a] rounded-sm"
                    >
                      <div
                        className={`relative w-full overflow-hidden bg-[#0e090a] border border-[#341d20] group-hover:border-[#9e2a2b] transition-colors ${
                          project.category === 'Graphics Design'
                            ? 'aspect-[4/3]'
                            : 'aspect-[16/9]'
                        }`}
                      >
                        {!hasFailed && project.image ? (
                          <img
                            src={project.image}
                            alt={project.imageAlt ?? project.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                            }
                            className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-105 ${
                              project.category === 'Graphics Design'
                                ? 'object-contain p-1.5'
                                : 'object-cover'
                            }`}
                          />
                        ) : project.embedUrl ? (
                          <div className="w-full h-full flex flex-col items-center justify-between pt-5 pb-9 bg-[radial-gradient(circle_at_50%_50%,#5c1618_0%,#1b0c0e_62%,#0c0808_100%)] text-[#e8d9c5] px-4 text-center">
                            <span className="text-[11px] font-mono-time uppercase tracking-[0.14em] text-[#e8d9c5]/80">
                              Facebook Reel
                            </span>
                            <span className="text-xs text-[#b09e90]">
                              Click to play video
                            </span>
                          </div>
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#241013] to-[#0e090a] text-[#e8d9c5]">
                            <Film className="w-8 h-8 text-[#c2413a] mb-2" />
                            <span className="font-display text-2xl font-bold">
                              {project.title}
                            </span>
                          </div>
                        )}

                        {/* Scrim + subtle hover affordance */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0808]/80 via-[#0a0808]/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                        <div
                          className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                            project.category === 'Graphics Design'
                              ? 'opacity-0 group-hover:opacity-100'
                              : 'opacity-100'
                          }`}
                        >
                          <span className="w-11 h-11 rounded-full bg-[#0a0808]/80 border border-[#e8d9c5]/50 group-hover:bg-[#9e2a2b] group-hover:border-[#e8d9c5] flex items-center justify-center text-[#f4eadc] transition-all duration-200 group-hover:scale-105">
                            {project.category === 'Graphics Design' ? (
                              <Maximize2 className="w-4 h-4" />
                            ) : (
                              <Play className="w-4.5 h-4.5 fill-current ml-0.5" />
                            )}
                          </span>
                        </div>

                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono-time text-[#e8d9c5]/90">
                          <span>{project.fps}</span>
                          <span>{project.duration}</span>
                        </div>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-display text-2xl font-bold text-[#e8d9c5] group-hover:text-[#f4eadc] tracking-wide leading-tight truncate">
                            {project.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#8f7f73] truncate">
                            {project.subtitle} · {project.year}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#8f7f73] group-hover:text-[#c2413a] shrink-0 mt-1 transition-colors" />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Additional Typographic Archive Reels (zero fake placeholders) */}
            {archiveProjects.length > 0 && (
              <div className="mt-7 pt-5 border-t border-[#261417]">
                <p className="text-xs font-medium text-[#8f7f73] mb-3">
                  Additional Selected Cuts
                </p>
                <div className="divide-y divide-[#261417]">
                  {archiveProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="w-full py-3.5 flex items-center justify-between gap-4 text-left group cursor-pointer hover:bg-[#140d0e] px-2 -mx-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2413a]"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-xl font-bold text-[#e8d9c5] group-hover:text-[#f4eadc] tracking-wide truncate">
                          {project.title}
                        </p>
                        <p className="text-xs text-[#8f7f73] truncate">
                          {project.client} · {project.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <span className="text-xs font-mono-time text-[#b09e90] hidden sm:inline">
                          {project.duration}
                        </span>
                        <span className="text-xs font-medium text-[#c2413a] group-hover:text-[#e8d9c5] inline-flex items-center gap-1 transition-colors">
                          Preview
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredProjects.length === 0 && (
              <div className="border border-dashed border-[#3a1f22] bg-[#120b0c] px-6 py-14 text-center">
                <p className="font-display text-3xl font-bold text-[#e8d9c5]">
                  Coming Soon
                </p>
                <p className="mt-2 text-sm text-[#8f7f73] max-w-sm mx-auto">
                  No {activeCategory.toLowerCase()} projects have been uploaded yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
