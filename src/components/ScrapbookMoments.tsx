import React from 'react';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { ScrapbookMoment } from '../types/content';

interface ScrapbookMomentsProps {
  moments: ScrapbookMoment[];
  onOpenCustomize: () => void;
}

const TAPE_STYLES: Record<ScrapbookMoment['tapeTone'], string> = {
  blush: 'bg-[#FBCFE8]/75 border-[#F9A8D4]/40',
  rose: 'bg-[#FECDD3]/75 border-[#FDA4AF]/40',
  cream: 'bg-[#FDF2F5]/90 border-[#F3D4DF]/60',
};

export const ScrapbookMoments: React.FC<ScrapbookMomentsProps> = ({
  moments,
  onOpenCustomize,
}) => {
  return (
    <section
      id="scrapbook"
      className="relative border-t border-[#F3D4DF]/60 bg-[#FDF2F5]/75 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.16em] text-[#7C4D5E]">
              Special Moments · Personal Scrapbook
            </p>
            <h2 className="font-editorial text-3xl font-semibold text-[#3B1522] sm:text-5xl">
              Pages Saved From Our Story
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenCustomize}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F3D4DF] bg-white px-5 py-2.5 text-sm font-medium text-[#3B1522] transition-colors hover:bg-[#FCE7EE] whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4 text-[#C83E67]" aria-hidden="true" />
            <span>Add or Edit Notes</span>
          </button>
        </div>

        {/* Scrapbook Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {moments.map((moment, idx) => (
            <motion.article
              key={moment.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: Math.min(idx * 0.08, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ '--card-tilt': `${moment.tilt}deg` } as React.CSSProperties}
              className="scrapbook-shadow relative rounded-2xl border border-[#F3D4DF] bg-[#FFFDFD] p-7 pt-9 transition-transform duration-300 [transform:rotate(var(--card-tilt))] hover:[transform:rotate(0deg)] sm:p-9 sm:pt-11"
            >
              {/* Washi Tape Accent */}
              <div
                aria-hidden="true"
                className={`absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-2 border backdrop-blur-[1px] ${
                  TAPE_STYLES[moment.tapeTone]
                }`}
              />

              {/* Unboxed Editorial Metadata */}
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#7C4D5E]">
                <span className="font-medium text-[#C83E67]">{moment.dateLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{moment.location}</span>
              </div>

              {/* Moment Title */}
              <h3 className="font-editorial mb-4 text-2xl font-semibold text-[#3B1522] sm:text-3xl">
                {moment.title}
              </h3>

              {/* Personal Handwritten-Feeling Prose */}
              <p className="text-sm leading-relaxed text-[#7C4D5E] sm:text-base">
                {moment.note}
              </p>

              {/* Delicate Pressed Heart Corner Motif */}
              <div className="mt-6 flex items-center justify-end">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-[#E6A3B9]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M12 20.5s-7-4.35-9-9.1C1.3 7.36 4.2 4 7.7 4c1.95 0 3.55 1.05 4.3 2.4C12.75 5.05 14.35 4 16.3 4 19.8 4 22.7 7.36 21 11.4c-2 4.75-9 9.1-9 9.1z" />
                </svg>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
