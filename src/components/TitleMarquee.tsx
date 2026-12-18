import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface TitleMarqueeProps {
  title: string;
}

export function TitleMarquee({ title }: TitleMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();

  const unit = `${title} / `;
  const repeatedUnits = Array.from({ length: 6 }, (_, i) => (
    <span key={i} className="shrink-0 pr-[0.18em]">
      {unit}
    </span>
  ));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-1/2 z-[5] -translate-y-1/2 overflow-hidden select-none"
    >
      {/* Sharp center marquee masked at the edges */}
      <div className="marquee-edge-mask relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={title}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, filter: 'blur(14px)', x: 28 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, filter: 'blur(0px)', x: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, filter: 'blur(14px)', x: -28 }
            }
            transition={{ duration: prefersReducedMotion ? 0.25 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-[28vw] leading-[0.88] font-semibold tracking-[-0.03em] text-[var(--text)] uppercase md:text-[20vw]"
          >
            {prefersReducedMotion ? (
              <div className="flex justify-center whitespace-nowrap">
                <span>{title}</span>
              </div>
            ) : (
              <div className="marquee-track whitespace-nowrap">
                <div className="flex shrink-0">{repeatedUnits}</div>
                <div className="flex shrink-0" aria-hidden="true">
                  {repeatedUnits}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle atmospheric edge blur overlays to feather typography into dark edges */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-[18%] md:w-[22%]"
        style={{
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          maskImage: 'linear-gradient(to right, #000 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, #000 0%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-[18%] md:w-[22%]"
        style={{
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          maskImage: 'linear-gradient(to left, #000 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to left, #000 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
