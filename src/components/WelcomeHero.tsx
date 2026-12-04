import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, SlidersHorizontal } from 'lucide-react';

interface WelcomeHeroProps {
  greeting: string;
  subtitle: string;
  buttonLabel: string;
  onOpenSurprise: () => void;
  onOpenCustomize: () => void;
}

export const WelcomeHero: React.FC<WelcomeHeroProps> = ({
  greeting,
  subtitle,
  buttonLabel,
  onOpenSurprise,
  onOpenCustomize,
}) => {
  return (
    <section
      id="welcome"
      className="relative flex min-h-[calc(100vh-4.25rem)] items-center justify-center overflow-hidden px-4 py-16 sm:px-6 lg:py-24"
    >
      {/* Dreamy Soft Blush Halos */}
      <div
        aria-hidden="true"
        className="rose-halo animate-glow-breathe pointer-events-none absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl sm:h-[44rem] sm:w-[44rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#FCE7EE]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-[#FDF2F5]/90 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        {/* Animated Glowing Heart Centerpiece */}
        <div className="relative mb-8 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="animate-glow-breathe absolute h-28 w-28 rounded-full bg-[#F9A8D4]/45 blur-xl"
          />
          <div className="animate-heartbeat relative flex h-20 w-20 items-center justify-center rounded-full border border-[#F3D4DF] bg-white/90 shadow-lg shadow-[#C83E67]/15">
            <svg
              viewBox="0 0 24 24"
              className="h-10 w-10 text-[#C83E67] drop-shadow-sm"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        {/* Quiet unboxed kicker */}
        <p className="mb-3 text-xs font-medium tracking-[0.18em] text-[#7C4D5E]">
          A Little Piece of My Heart · Just For You
        </p>

        {/* Main Greeting */}
        <h1 className="font-editorial mb-5 text-4xl font-semibold tracking-tight text-[#3B1522] sm:text-6xl lg:text-7xl">
          {greeting} <span aria-hidden="true">❤️</span>
        </h1>

        {/* Emotional Subtitle */}
        <p className="mb-10 max-w-xl text-base leading-relaxed text-[#7C4D5E] sm:text-xl">
          {subtitle}
        </p>

        {/* Primary & Secondary Actions */}
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={onOpenSurprise}
            className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#C83E67] px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#C83E67]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#AD2D53] hover:shadow-lg hover:shadow-[#C83E67]/30 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E67]"
          >
            <span>{buttonLabel}</span>
            <ArrowDown
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onOpenCustomize}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#F3D4DF] bg-white/85 px-6 py-3.5 text-sm font-medium text-[#3B1522] transition-all duration-200 hover:border-[#E5B3C5] hover:bg-[#FDF2F5] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E67]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#C83E67]" aria-hidden="true" />
            <span>Customize Text & Photos</span>
          </button>
        </div>

        {/* Gentle Music Hint */}
        <p className="mt-8 text-xs text-[#7C4D5E]">
          Tip: Tap Play Music in the top bar anytime for a gentle melody.
        </p>
      </motion.div>
    </section>
  );
};
