import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface FloatingHeartsProps {
  burstKey: number;
}

interface AmbientHeart {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  driftX: string;
  driftRot: string;
  color: string;
}

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  color: string;
}

export const FloatingHearts: React.FC<FloatingHeartsProps> = ({ burstKey }) => {
  const ambientHearts = useMemo<AmbientHeart[]>(() => {
    const palette = ['#F9A8D4', '#F472B6', '#FBCFE8', '#FDA4AF', '#E11D48'];
    return Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: `${((i * 19 + 7) % 94) + 3}%`,
      size: 12 + (i % 4) * 5,
      duration: `${15 + (i % 6) * 3}s`,
      delay: `${-(i * 2.3)}s`,
      opacity: 0.16 + (i % 4) * 0.06,
      driftX: `${(i % 2 === 0 ? 1 : -1) * (16 + (i % 5) * 8)}px`,
      driftRot: `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 6)}deg`,
      color: palette[i % palette.length],
    }));
  }, []);

  const burstHearts = useMemo<BurstHeart[]>(() => {
    if (burstKey === 0) return [];
    const palette = ['#E11D48', '#F43F5E', '#FB7185', '#F472B6', '#FDA4AF'];
    return Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      const radius = 90 + (i % 3) * 65;
      return {
        id: i,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius - 40,
        scale: 0.75 + (i % 4) * 0.2,
        rotate: (i % 2 === 0 ? 1 : -1) * (15 + i * 4),
        color: palette[i % palette.length],
      };
    });
  }, [burstKey]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {ambientHearts.map((heart) => (
          <svg
            key={heart.id}
            viewBox="0 0 24 24"
            fill={heart.color}
            className="animate-float-heart absolute bottom-0"
            style={
              {
                left: heart.left,
                width: `${heart.size}px`,
                height: `${heart.size}px`,
                animationDuration: heart.duration,
                animationDelay: heart.delay,
                '--heart-opacity': heart.opacity,
                '--drift-x': heart.driftX,
                '--drift-rot': heart.driftRot,
              } as React.CSSProperties
            }
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        ))}
      </div>

      <AnimatePresence>
        {burstKey > 0 && (
          <div
            key={burstKey}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center overflow-hidden"
          >
            {burstHearts.map((item) => (
              <motion.svg
                key={item.id}
                viewBox="0 0 24 24"
                fill={item.color}
                className="absolute h-6 w-6"
                initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.3, rotate: 0 }}
                animate={{
                  opacity: 0,
                  x: item.x,
                  y: item.y,
                  scale: item.scale,
                  rotate: item.rotate,
                }}
                transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </motion.svg>
            ))}
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
