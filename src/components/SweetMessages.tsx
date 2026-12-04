import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SweetMessage } from '../types/content';

interface SweetMessagesProps {
  messages: SweetMessage[];
  onOpenCustomize: () => void;
}

export const SweetMessages: React.FC<SweetMessagesProps> = ({
  messages,
  onOpenCustomize,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);

  const safeIndex = activeIndex < messages.length ? activeIndex : 0;
  const currentMessage = messages[safeIndex];

  useEffect(() => {
    if (!autoAdvance || messages.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % messages.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [autoAdvance, messages.length]);

  const handlePrev = () => {
    setAutoAdvance(false);
    setActiveIndex((prev) => (prev - 1 + messages.length) % messages.length);
  };

  const handleNext = () => {
    setAutoAdvance(false);
    setActiveIndex((prev) => (prev + 1) % messages.length);
  };

  return (
    <section
      id="messages"
      className="relative border-t border-[#F3D4DF]/60 bg-[#FDF2F5]/65 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <p className="mb-2 text-xs font-medium tracking-[0.16em] text-[#7C4D5E]">
            Sweet Messages · Words From My Heart
          </p>
          <h2 className="font-editorial text-3xl font-semibold text-[#3B1522] sm:text-5xl">
            Little Things I Want You to Know
          </h2>
        </div>

        {/* One-by-one Message Stage */}
        <div className="relative overflow-hidden rounded-3xl border border-[#F3D4DF] bg-white p-8 shadow-xl shadow-[#C83E67]/5 sm:p-14">
          {/* Soft corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#FCE7EE]/70 blur-2xl"
          />

          <div className="relative min-h-[220px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {currentMessage && (
                <motion.article
                  key={currentMessage.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto max-w-2xl text-center"
                >
                  <p className="mb-4 text-xs font-medium tracking-[0.12em] text-[#C83E67]">
                    {currentMessage.note}
                  </p>
                  <h3 className="font-editorial mb-5 text-2xl font-semibold leading-snug text-[#3B1522] sm:text-4xl">
                    “{currentMessage.headline}”
                  </h3>
                  <p className="text-base leading-relaxed text-[#7C4D5E] sm:text-lg">
                    {currentMessage.body}
                  </p>
                </motion.article>
              )}
            </AnimatePresence>
          </div>

          {/* Controls Row */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3D4DF]/70 pt-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous message"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#F3D4DF] bg-[#FFFDFD] px-3.5 py-2 text-xs font-medium text-[#3B1522] transition-colors hover:bg-[#FDF2F5] whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next message"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#F3D4DF] bg-[#FFFDFD] px-3.5 py-2 text-xs font-medium text-[#3B1522] transition-colors hover:bg-[#FDF2F5] whitespace-nowrap"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Step Indicators */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Message selector">
              {messages.map((msg, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={msg.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Read message ${idx + 1}`}
                    onClick={() => {
                      setAutoAdvance(false);
                      setActiveIndex(idx);
                    }}
                    className={`h-2.5 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'w-7 bg-[#C83E67]'
                        : 'w-2.5 bg-[#F3D4DF] hover:bg-[#E6B2C5]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setAutoAdvance((prev) => !prev)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#7C4D5E] transition-colors hover:bg-[#FDF2F5] hover:text-[#3B1522] whitespace-nowrap"
              >
                {autoAdvance ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause Cycle</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Auto Cycle</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onOpenCustomize}
                className="inline-flex min-h-[40px] items-center px-2 text-xs font-medium text-[#C83E67] underline-offset-4 hover:underline whitespace-nowrap"
              >
                Edit Messages
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
