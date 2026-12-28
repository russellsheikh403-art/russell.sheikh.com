import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Pause,
  Play,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  formatTimecode,
  type ReelProject,
} from '../data/portfolioData';

interface ReelLightboxModalProps {
  project: ReelProject | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function ReelLightboxModal({
  project,
  onClose,
  onNavigate,
  onRequestSimilar,
}: ReelLightboxModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [frame, setFrame] = useState(0);
  const [showGradeCompare, setShowGradeCompare] = useState(false);
  const [splitPercent, setSplitPercent] = useState(52);

  useEffect(() => {
    setElapsedSec(0);
    setFrame(0);
    setIsPlaying(true);
    setShowGradeCompare(false);
    setSplitPercent(52);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNavigate) onNavigate('next');
      if (e.key === 'ArrowLeft' && onNavigate) onNavigate('prev');
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose, onNavigate]);

  useEffect(() => {
    if (!project || !isPlaying || project.embedUrl || project.category === 'Graphics Design') return;
    const interval = window.setInterval(() => {
      setFrame((prevFrame) => {
        if (prevFrame >= 23) {
          setElapsedSec((prevSec) =>
            prevSec + 1 >= project.durationSeconds ? 0 : prevSec + 1
          );
          return 0;
        }
        return prevFrame + 2;
      });
    }, 83);
    return () => window.clearInterval(interval);
  }, [project, isPlaying]);

  if (!project) return null;

  const progressPct = Math.min(
    100,
    ((elapsedSec + frame / 24) / Math.max(1, project.durationSeconds)) * 100
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Screening ${project.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060405]/92 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1040px] bg-[#120b0c] border border-[#3a1f22] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#261417]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-time text-xs text-[#c2413a] whitespace-nowrap shrink-0">
              {project.year}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#e8d9c5] leading-none truncate">
              {project.title}
            </h3>
            <span className="hidden sm:inline text-xs text-[#8f7f73] truncate">
              · {project.client}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label="Previous project"
                  className="w-9 h-9 border border-[#341d20] hover:border-[#c2413a] text-[#e8d9c5] flex items-center justify-center rounded-sm transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label="Next project"
                  className="w-9 h-9 border border-[#341d20] hover:border-[#c2413a] text-[#e8d9c5] flex items-center justify-center rounded-sm transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="w-9 h-9 border border-[#341d20] hover:border-[#e8d9c5] text-[#e8d9c5] flex items-center justify-center rounded-sm transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cinema Frame Viewport, Embedded Reel, or Full Static Graphic Viewer */}
        {project.embedUrl ? (
          <div className="relative w-full min-h-[460px] sm:min-h-[540px] bg-[#070505] flex flex-col items-center justify-center gap-4 px-4 py-6">
            <div className="w-full max-w-[340px] h-[480px] sm:h-[520px] bg-[#0f0a0b] border border-[#341d20] overflow-hidden rounded-sm">
              <iframe
                src={project.embedUrl}
                title={project.title}
                className="w-full h-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            {project.externalVideoUrl && (
              <a
                href={project.externalVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#f4eadc] bg-[#9e2a2b] hover:bg-[#b83735] rounded-sm transition-colors"
              >
                Open Reel on Facebook
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        ) : project.category === 'Graphics Design' && project.image ? (
          <div className="relative w-full bg-[#070505] flex items-center justify-center p-4 sm:p-6">
            <img
              src={project.image}
              alt={project.imageAlt ?? project.title}
              referrerPolicy="no-referrer"
              className="max-h-[68vh] w-auto max-w-full object-contain border border-[#2d181b]"
            />
          </div>
        ) : (
        <div className="relative aspect-[16/9] w-full bg-[#070505] overflow-hidden select-none">
          {project.image ? (
            <>
              {/* Final Graded Layer */}
              <img
                src={project.image}
                alt={project.imageAlt ?? project.title}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover ${
                  isPlaying && !showGradeCompare ? 'animate-reel-pan' : ''
                }`}
              />

              {/* Optional Interactive LOG vs Grade Comparison Overlay */}
              {showGradeCompare && (
                <>
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                  >
                    <img
                      src={project.image}
                      alt="Uncolored flat LOG camera reference"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{
                        filter: 'saturate(0.32) contrast(0.68) brightness(1.12)',
                      }}
                    />
                  </div>
                  {/* Divider rule */}
                  <div
                    className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#e8d9c5]"
                    style={{ left: `${splitPercent}%` }}
                  />
                  <span className="absolute top-3 left-3 px-2 py-1 text-[11px] font-mono-time bg-[#0a0808]/80 text-[#e8d9c5]">
                    Flat LOG
                  </span>
                  <span className="absolute top-3 right-3 px-2 py-1 text-[11px] font-mono-time bg-[#9e2a2b]/90 text-[#f4eadc]">
                    Final Grade
                  </span>
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={splitPercent}
                    onChange={(e) => setSplitPercent(Number(e.target.value))}
                    aria-label="Compare raw LOG footage and final color grade"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                  />
                </>
              )}
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1f0e11] via-[#110a0b] to-[#080606] text-center p-8">
              <Film className="w-10 h-10 text-[#c2413a] mb-3" />
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#e8d9c5]">
                {project.title}
              </p>
              <p className="mt-2 text-sm text-[#b09e90] max-w-md">{project.subtitle}</p>
            </div>
          )}

          {/* Subtle bottom gradient for playback bar legibility */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060405]/95 via-[#060405]/45 to-transparent" />

          {/* Bottom Timeline Controls */}
          <div className="absolute inset-x-0 bottom-0 px-4 sm:px-5 pb-3.5 z-10">
            {/* Scrub bar */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Seek timeline"
              aria-valuemin={0}
              aria-valuemax={project.durationSeconds}
              aria-valuenow={Math.floor(elapsedSec)}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                setElapsedSec(Math.floor(ratio * project.durationSeconds));
                setFrame(0);
              }}
              className="relative h-2 w-full bg-[#e8d9c5]/20 hover:h-2.5 transition-all cursor-pointer mb-3"
            >
              <div
                className="h-full bg-[#c2413a]"
                style={{ width: `${progressPct}%` }}
              />
              {project.chapters.map((chapter) => {
                const left = (chapter.timeSec / Math.max(1, project.durationSeconds)) * 100;
                return (
                  <span
                    key={chapter.label}
                    style={{ left: `${left}%` }}
                    className="absolute top-0 bottom-0 w-px bg-[#0a0808]"
                    aria-hidden="true"
                  />
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                  className="w-8 h-8 rounded-sm bg-[#9e2a2b] hover:bg-[#c2413a] text-[#f4eadc] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>
                <span className="font-mono-time text-xs text-[#e8d9c5]">
                  {formatTimecode(elapsedSec, frame)} / {formatTimecode(project.durationSeconds, 0)}
                </span>
                <span className="hidden sm:inline font-mono-time text-[11px] text-[#b09e90]">
                  {project.format}
                </span>
              </div>

              {project.image && (
                <button
                  type="button"
                  onClick={() => setShowGradeCompare((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                    showGradeCompare
                      ? 'bg-[#e8d9c5] text-[#0a0808]'
                      : 'bg-[#1a1012]/90 text-[#e8d9c5] border border-[#3a1f22] hover:border-[#c2413a]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  {showGradeCompare ? 'Exit Grade Compare' : 'Compare LOG / Grade'}
                </button>
              )}
            </div>
          </div>
        </div>
        )}

        {/* Chapter Jump Strip + Project Details */}
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 flex flex-col gap-4">
            {!project.embedUrl && project.category !== 'Graphics Design' && (
              <div className="flex flex-wrap items-center gap-2">
                {project.chapters.map((chapter) => (
                  <button
                    key={chapter.label}
                    type="button"
                    onClick={() => {
                      setElapsedSec(chapter.timeSec);
                      setFrame(0);
                      setIsPlaying(true);
                    }}
                    className="px-2.5 py-1.5 text-xs bg-[#180f11] hover:bg-[#241316] text-[#e8d9c5] border border-[#2d181b] rounded-sm transition-colors cursor-pointer"
                  >
                    <span className="font-mono-time text-[#c2413a] mr-1.5">
                      {String(Math.floor(chapter.timeSec / 60)).padStart(2, '0')}:
                      {String(chapter.timeSec % 60).padStart(2, '0')}
                    </span>
                    {chapter.label}
                  </button>
                ))}
              </div>
            )}

            <p className="text-sm leading-relaxed text-[#b09e90]">{project.summary}</p>
            <p className="text-sm font-medium text-[#e8d9c5]">
              Result: <span className="text-[#c2413a]">{project.outcome}</span>
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#261417] lg:pl-6 flex flex-col justify-between gap-4">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              <div>
                <dt className="text-[#8f7f73]">Role</dt>
                <dd className="text-[#e8d9c5] font-medium mt-0.5">{project.role}</dd>
              </div>
              <div>
                <dt className="text-[#8f7f73]">Frame Rate</dt>
                <dd className="text-[#e8d9c5] font-mono-time mt-0.5">{project.fps}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#8f7f73]">Finishing Stack</dt>
                <dd className="text-[#e8d9c5] font-medium mt-0.5">
                  {project.tools.join(' · ')}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onRequestSimilar(project.title)}
              className="w-full py-2.5 px-4 text-sm font-semibold text-[#f4eadc] bg-[#9e2a2b] hover:bg-[#b83735] rounded-sm transition-colors cursor-pointer"
            >
              Book a Similar Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
