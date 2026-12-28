import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Film, Play, Quote } from 'lucide-react';
import { EDITOR_PROFILE } from '../data/portfolioData';
import { CircularStamp, SignatureMark } from './SignatureMark';

interface HeroProps {
  onPlayShowreel: () => void;
  onOpenBooking: () => void;
}

const MARQUEE_ITEMS = [
  'Music Videos',
  'Color Grading',
  'Cinematic Video',
  'Photography & Videography',
  'Editing & Cinematic Storytelling',
  'Graphics Design',
];

function AnimatedStatValue({ raw }: { raw: string }) {
  const match = raw.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    const parsed = raw.match(/^(\d+)(.*)$/);
    if (!parsed) return;
    const goal = Number(parsed[1]);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(goal);
      return;
    }
    let rafId = 0;
    const duration = 1100;
    const startTime = performance.now() + 350;

    const tick = (now: number) => {
      if (now < startTime) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * goal));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [raw]);

  if (!match) return <>{raw}</>;
  return (
    <>
      {display}
      {suffix}
    </>
  );
}

export function Hero({ onPlayShowreel, onOpenBooking }: HeroProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-[#0a0808] cinema-grain overflow-hidden pt-6 sm:pt-8"
    >
      {/* Subtle atmospheric top crimson glow behind the masthead/halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-48 sm:top-56 w-[520px] h-[520px] rounded-full opacity-35 blur-3xl transition-transform duration-500 ease-out"
        style={{
          background: 'radial-gradient(circle, #8a1d1f 0%, #3d0c0d 45%, transparent 72%)',
          transform: `translate3d(calc(-50% + ${parallax.x * -18}px), ${parallax.y * -14}px, 0)`,
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* 1. Horizontal shutter wipe metadata strip */}
        <div className="animate-wipe-right flex items-center justify-between gap-4 text-xs sm:text-[13px] tracking-[0.06em] text-[#b09e90] pb-3 sm:pb-4 border-b border-[#261417]">
          <span className="truncate">{EDITOR_PROFILE.kickerLeft}</span>
          <span
            className="hidden sm:inline-block h-px flex-1 max-w-[260px] bg-[#341d20]"
            aria-hidden="true"
          />
          <span className="whitespace-nowrap shrink-0 text-[#e8d9c5]">
            {EDITOR_PROFILE.kickerRight}
          </span>
        </div>

        {/* 2. Monumental poster masthead with vertical curtain unmask */}
        <div className="relative pt-3 sm:pt-4 flex flex-col items-center overflow-hidden lg:overflow-visible">
          <h1
            className="animate-masthead-curtain font-display font-black text-[#e8d9c5] leading-[0.86] tracking-[-0.012em] text-center select-none w-full uppercase"
            style={{ fontSize: 'clamp(3.2rem, 11.2vw, 10.4rem)' }}
          >
            RUSSELL SHEIKH
          </h1>

          {/* Signature rotating stamp mark resting at the lower-right edge of the masthead */}
          <div className="hidden lg:block absolute right-0 -bottom-8 z-20 animate-pop-in">
            <CircularStamp className="w-28 h-28" />
          </div>
        </div>

        {/* Main 3-column poster composition */}
        <div className="relative mt-4 lg:-mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end pb-12 lg:pb-0">
          {/* 3. Left Column: Staggered slide-in from left + self-drawing signature */}
          <div className="lg:col-span-4 order-2 lg:order-1 lg:pb-14 flex flex-col gap-7">
            <div>
              <p
                className="animate-slide-in-left font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#e8d9c5] leading-none"
                style={{ animationDelay: '0.28s' }}
              >
                {EDITOR_PROFILE.shortTagline}
              </p>
              <ul className="mt-4 space-y-1.5 text-sm sm:text-[15px] text-[#b09e90]">
                {EDITOR_PROFILE.disciplines.map((item, idx) => (
                  <li
                    key={item}
                    className="animate-slide-in-left"
                    style={{ animationDelay: `${0.38 + idx * 0.08}s` }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div
                className="mt-5 w-10 h-0.5 bg-[#c2413a] animate-rule-draw"
                aria-hidden="true"
              />
            </div>

            <blockquote
              className="max-w-xs animate-slide-in-left"
              style={{ animationDelay: '0.58s' }}
            >
              <Quote className="w-6 h-6 text-[#c2413a] mb-3" strokeWidth={2} aria-hidden="true" />
              <p className="text-[15px] leading-relaxed text-[#e8d9c5]/90">
                {EDITOR_PROFILE.heroQuote}
              </p>
              <div className="mt-5 text-[#e8d9c5]/80">
                <SignatureMark className="w-36 h-9" animated />
              </div>
            </blockquote>
          </div>

          {/* 4. Center Column: Breathing crimson halo, counter-rotating ring, lens focus-pull portrait */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center relative">
            <div className="relative w-full max-w-[380px] sm:max-w-[410px] aspect-[3/4] flex items-end justify-center">
              {/* Thin counter-rotating cinematic aperture ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[9.5%] left-1/2 -translate-x-1/2 w-[88%] aspect-square rounded-full border border-dashed border-[#c2413a]/30 animate-slow-spin-reverse"
              />

              {/* Subtle breathing crimson halo with gentle opposite parallax */}
              <div
                aria-hidden="true"
                className="absolute top-[12%] left-1/2 w-[82%] aspect-square rounded-full transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(calc(-50% + ${parallax.x * -10}px), ${parallax.y * -8}px, 0)`,
                }}
              >
                <div
                  className="absolute inset-0 rounded-full animate-halo-breathe"
                  style={{
                    background:
                      'radial-gradient(circle at 40% 34%, #9c2528 0%, #611416 55%, #2b0708 100%)',
                    boxShadow: '0 0 90px rgba(158, 42, 43, 0.34)',
                  }}
                />
              </div>

              {/* Portrait with gentle foreground parallax + lens focus-pull entrance */}
              <div
                className="relative z-10 w-full h-full transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${parallax.x * 8}px, ${parallax.y * 5}px, 0)`,
                }}
              >
                {!portraitFailed ? (
                  <img
                    src={EDITOR_PROFILE.heroImage}
                    alt="Monochrome side-profile portrait of Russell Sheikh"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.75)] animate-focus-pull"
                  />
                ) : (
                  <div className="w-[82%] mx-auto aspect-square rounded-full mt-14 flex flex-col items-center justify-center bg-[#1c0c0e] border border-[#341d20] text-[#e8d9c5]">
                    <Film className="w-10 h-10 text-[#c2413a] mb-2" />
                    <span className="font-display text-3xl font-extrabold tracking-wide">
                      {EDITOR_PROFILE.name}
                    </span>
                  </div>
                )}
              </div>

              {/* Subtle bottom gradient seam fade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-10 bg-gradient-to-t from-[#0a0808] via-[#0a0808]/55 to-transparent"
              />

              {/* Pop-in Showreel Play Trigger */}
              <button
                type="button"
                onClick={onPlayShowreel}
                className="animate-pop-in group absolute bottom-5 right-2 sm:right-3 z-20 inline-flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-[#140d0e]/95 border border-[#4a262a] hover:border-[#c2413a] text-[#f4eadc] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2413a]"
              >
                <span className="w-8 h-8 rounded-full bg-[#9e2a2b] group-hover:bg-[#c2413a] flex items-center justify-center transition-all duration-200 group-hover:scale-105">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                <span className="text-xs font-semibold tracking-wide whitespace-nowrap">
                  Play Reel
                </span>
              </button>
            </div>
          </div>

          {/* 5. Right Column: Slide-in from right */}
          <div className="lg:col-span-4 order-3 lg:pb-14 flex flex-col items-start lg:pl-4">
            <h2
              className="animate-slide-in-right font-display font-extrabold text-[#e8d9c5] leading-[0.9] tracking-[0.01em] text-5xl sm:text-6xl"
              style={{ animationDelay: '0.32s' }}
            >
              VIDEO
              <br />
              PORTFOLIO
            </h2>
            <p
              className="animate-slide-in-right mt-2.5 text-sm font-semibold tracking-[0.08em] text-[#c2413a]"
              style={{ animationDelay: '0.42s' }}
            >
              {EDITOR_PROFILE.role}
            </p>
            <p
              className="animate-slide-in-right mt-4 text-[15px] leading-relaxed text-[#b09e90] max-w-sm"
              style={{ animationDelay: '0.52s' }}
            >
              {EDITOR_PROFILE.heroBio}
            </p>

            <div
              className="animate-slide-in-right mt-7 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '0.62s' }}
            >
              <button
                type="button"
                onClick={onPlayShowreel}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#f4eadc] bg-[#9e2a2b] hover:bg-[#b83735] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8d9c5]"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch Showreel
              </button>

              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-semibold text-[#e8d9c5] hover:text-[#c2413a] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2413a] rounded-sm"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 6. Full-width KPI proof strip with animated count-up */}
        <div className="border-t border-b border-[#341d20] py-7 sm:py-8 grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6">
          {EDITOR_PROFILE.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col ${
                idx > 0 ? 'lg:border-l lg:border-[#261417] lg:pl-8' : ''
              }`}
            >
              <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#e8d9c5] leading-none tabular-nums">
                <AnimatedStatValue raw={stat.value} />
              </span>
              <span className="mt-1.5 text-sm font-medium text-[#e8d9c5]/90">
                {stat.label}
              </span>
              <span className="text-xs text-[#8f7f73] mt-0.5">{stat.sublabel}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Quiet editorial scrolling marquee ribbon */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden border-b border-[#261417] bg-[#0e090a] py-3 select-none"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-6 px-6 text-xs tracking-[0.16em] uppercase text-[#8f7f73] whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="text-[#c2413a]" aria-hidden="true">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
