import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, MailOpen, RotateCcw } from 'lucide-react';

interface FinalEnvelopeProps {
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  finalHeartLine: string;
  onEnvelopeOpened?: () => void;
}

export const FinalEnvelope: React.FC<FinalEnvelopeProps> = ({
  salutation,
  paragraphs,
  closing,
  signature,
  finalHeartLine,
  onEnvelopeOpened,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      onEnvelopeOpened?.();
    }
  };

  return (
    <section
      id="surprise-letter"
      className="relative overflow-hidden border-t border-[#F3D4DF]/60 px-4 py-24 sm:px-6 lg:py-32"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="rose-halo pointer-events-none absolute top-1/2 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="mb-2 text-xs font-medium tracking-[0.16em] text-[#7C4D5E]">
          Final Surprise · One Last Thing
        </p>
        <h2 className="font-editorial mb-4 text-3xl font-semibold text-[#3B1522] sm:text-5xl">
          A Letter Sealed For You
        </h2>
        <p className="mx-auto mb-12 max-w-md text-sm text-[#7C4D5E] sm:text-base">
          {isOpen
            ? 'Read slowly—every single word comes straight from the heart.'
            : 'Click the wax-sealed envelope below to open your personal letter.'}
        </p>

        {/* Interactive Animated Envelope */}
        <div className="flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.button
                key="closed-envelope"
                type="button"
                onClick={handleOpen}
                aria-label="Open personal love letter envelope"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative mx-auto w-full max-w-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E67]"
              >
                {/* Envelope Body */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#EAB8CA] bg-gradient-to-b from-[#FCE7EE] to-[#FAD7E4] shadow-xl shadow-[#C83E67]/15">
                  {/* Inner letter peek edge */}
                  <div className="absolute inset-x-4 top-2 h-6 rounded-t-md bg-white/80" />

                  {/* Bottom & Side Fold Triangles (SVG) */}
                  <svg
                    viewBox="0 0 400 250"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <polygon points="0,0 200,138 0,250" fill="#FDF2F5" opacity="0.92" />
                    <polygon points="400,0 200,138 400,250" fill="#FDF2F5" opacity="0.88" />
                    <polygon points="0,250 200,122 400,250" fill="#FFFFFF" opacity="0.95" />
                    <path
                      d="M0,250 L200,122 L400,250"
                      fill="none"
                      stroke="#EAB8CA"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Top Flap */}
                  <svg
                    viewBox="0 0 400 155"
                    preserveAspectRatio="none"
                    className="absolute inset-x-0 top-0 h-[62%] w-full origin-top transition-transform duration-300 group-hover:scale-y-95"
                    aria-hidden="true"
                  >
                    <polygon
                      points="0,0 400,0 200,145"
                      fill="#FCE7EE"
                      stroke="#EAB8CA"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Crimson Wax Heart Seal */}
                  <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 group-hover:scale-110">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F9A8D4]/50 bg-[#C83E67] text-white shadow-lg shadow-[#9D174D]/30">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-7 w-7"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C83E67]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Tap to Open Letter</span>
                </div>
              </motion.button>
            ) : (
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative mx-auto w-full max-w-2xl rounded-2xl border border-[#F3D4DF] bg-white p-8 text-left shadow-2xl shadow-[#C83E67]/10 sm:p-12"
              >
                {/* Open Envelope Header Bar */}
                <div className="mb-8 flex items-center justify-between border-b border-[#F3D4DF]/70 pb-4 text-xs text-[#7C4D5E]">
                  <span className="inline-flex items-center gap-2 font-medium text-[#C83E67]">
                    <MailOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Personal Letter</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#7C4D5E] transition-colors hover:bg-[#FDF2F5] hover:text-[#3B1522]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Fold Envelope</span>
                  </button>
                </div>

                {/* Letter Content */}
                <div className="space-y-5">
                  <p className="font-editorial text-3xl font-semibold italic text-[#3B1522]">
                    {salutation}
                  </p>

                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base leading-relaxed text-[#4E2332] sm:text-[17px]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  <div className="pt-4">
                    <p className="text-sm text-[#7C4D5E]">{closing}</p>
                    <p className="font-editorial mt-1 text-3xl font-semibold italic text-[#C83E67]">
                      {signature}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Closing Heart & Signature Message */}
        <div className="mt-20 flex flex-col items-center">
          <div className="relative mb-5 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="animate-glow-breathe absolute h-20 w-20 rounded-full bg-[#F9A8D4]/50 blur-lg"
            />
            <svg
              viewBox="0 0 24 24"
              className="animate-heartbeat relative h-12 w-12 text-[#C83E67]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <p className="font-editorial text-2xl font-semibold text-[#3B1522] sm:text-4xl">
            {finalHeartLine} <span aria-hidden="true">❤️</span>
          </p>
        </div>
      </div>
    </section>
  );
};
