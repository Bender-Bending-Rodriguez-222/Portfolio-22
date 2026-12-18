import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROCESS_STEPS, type ProcessStep } from '@/src/data/process';
import { Container } from './Container';
import { SectionHeader } from './SectionHeader';
import { ViewfinderFrame } from './ViewfinderFrame';
import { ProcessIllustration } from './ProcessIllustrations';

function ProcessMetaColumns({ step }: { step: ProcessStep }) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-8">
      <div>
        <span className="hud-mono mb-2.5 block text-[11px] text-[var(--text-3)]">
          DELIVERABLES
        </span>
        <ul className="flex flex-col gap-1.5">
          {step.deliverables.map((item) => (
            <li key={item} className="hud-mono text-[11px] text-[var(--text-2)]">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <span className="hud-mono mb-2.5 block text-[11px] text-[var(--text-3)]">
          TOOLS
        </span>
        <ul className="flex flex-col gap-1.5">
          {step.tools.map((item) => (
            <li key={item} className="hud-mono text-[11px] text-[var(--text-2)]">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ProcessSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const desktopContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const container = desktopContainerRef.current;
      if (!container) return;

      const viewportMid = window.innerHeight * 0.5;
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const dist = Math.abs(mid - viewportMid);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);

      const cRect = container.getBoundingClientRect();
      const total = Math.max(1, cRect.height - window.innerHeight * 0.65);
      const progressed = Math.max(0, Math.min(1, (viewportMid - cRect.top) / total));
      setScrollProgress(progressed);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const activeStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];
  const stepCountLabel = String(PROCESS_STEPS.length).padStart(2, '0');

  return (
    <section
      id="process"
      aria-label="How I work"
      className="relative z-10 w-full bg-[var(--bg)] py-24 md:pt-[160px] md:pb-[120px]"
    >
      <Container>
        <SectionHeader
          index="04"
          label="HOW I WORK"
          meta={`${stepCountLabel} STEPS`}
        />

        {/* DESKTOP (>= 1024px): Sticky left column + 4 stacked 80vh steps on right */}
        <div
          ref={desktopContainerRef}
          className="mt-16 hidden grid-cols-12 gap-8 lg:grid"
        >
          {/* Sticky left column (cols 1-5) */}
          <div className="col-span-5 self-start lg:sticky lg:top-[120px]">
            <div className="relative pl-7">
              {/* Vertical progress track at left edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-0 flex flex-col justify-between"
              >
                <div className="absolute inset-y-0 left-[2px] w-px bg-[var(--border)]" />
                <motion.div
                  className="absolute top-0 left-[2px] w-px origin-top bg-[var(--text)]"
                  style={{ height: '100%' }}
                  animate={{
                    scaleY: prefersReducedMotion
                      ? (activeIndex + 1) / PROCESS_STEPS.length
                      : scrollProgress,
                  }}
                  transition={{ duration: prefersReducedMotion ? 0.25 : 0.2, ease: 'linear' }}
                />

                {PROCESS_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  const isPassed = idx < activeIndex;
                  return (
                    <span
                      key={step.id}
                      className={`relative z-10 block transition-all duration-300 ${
                        isActive
                          ? 'h-[5px] w-[5px] bg-[var(--text)]'
                          : isPassed
                            ? 'h-[5px] w-[5px] border border-[var(--text)] bg-[var(--bg)]'
                            : 'h-[5px] w-[5px] border border-[var(--border)] bg-[var(--bg)]'
                      }`}
                    />
                  );
                })}
              </div>

              <h3 className="max-w-[14ch] font-sans text-[44px] leading-[1.02] font-medium tracking-[-0.03em] text-[var(--text)] xl:text-[48px]">
                A repeatable process for messy problems.
              </h3>

              {/* Giant rolling step number */}
              <div className="mt-10 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.index}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { y: '100%', opacity: 0.4, color: 'transparent' }
                    }
                    animate={{
                      y: '0%',
                      opacity: 1,
                      color: 'var(--text)',
                    }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { y: '-100%', opacity: 0.2 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0.25 : 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      WebkitTextStroke: '1px var(--text-2)',
                    }}
                    className="font-sans text-[180px] leading-[0.88] font-medium tracking-[-0.04em] tabular-nums select-none xl:text-[200px]"
                  >
                    {activeStep.index}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Active step name & duration */}
              <div className="mt-5 flex items-center gap-3">
                <span className="hud-mono text-[var(--text)]">{activeStep.name}</span>
                <span className="hud-mono text-[var(--text-3)]">·</span>
                <span className="hud-mono text-[var(--text-2)]">{activeStep.duration}</span>
              </div>
            </div>
          </div>

          {/* Right column (cols 7-12): 4 scrolling step blocks */}
          <div className="col-span-6 col-start-7 flex flex-col">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className={`flex min-h-[80vh] flex-col justify-center py-14 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  <div className="mb-7">
                    <span
                      className={`hud-mono px-1.5 py-0.5 transition-colors duration-300 ${
                        isActive
                          ? 'bg-[var(--text)] text-[var(--bg)]'
                          : 'text-[var(--text-2)]'
                      }`}
                    >
                      STEP {step.index} — {step.name}
                    </span>
                  </div>

                  <ViewfinderFrame active={isActive} className="w-full">
                    <div className="h-[200px] w-full bg-[var(--surface)]/40 p-3">
                      <ProcessIllustration type={step.id} active={isActive} />
                    </div>
                  </ViewfinderFrame>

                  <p className="mt-9 max-w-[36ch] font-sans text-[20px] leading-[1.4] text-[var(--text)]">
                    {step.description}
                  </p>

                  <ProcessMetaColumns step={step} />
                </div>
              );
            })}

            <div className="flex justify-end pt-4">
              <span
                className="text-[14px] leading-none text-[var(--text-2)]"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                then repeat
              </span>
            </div>
          </div>
        </div>

        {/* TABLET (768–1023px): No sticky split, outlined number left, content right, illustration below */}
        <div className="mt-14 hidden md:block lg:hidden">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.article
              key={step.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`${idx > 0 ? 'border-t border-[var(--border)] pt-14' : ''} ${
                idx < PROCESS_STEPS.length - 1 ? 'pb-14' : 'pb-4'
              }`}
            >
              <div className="grid grid-cols-12 items-start gap-8">
                <div className="col-span-4">
                  <span
                    style={{
                      color: 'transparent',
                      WebkitTextStroke: '1px var(--text-2)',
                    }}
                    className="font-sans text-[120px] leading-[0.88] font-medium tracking-[-0.04em] tabular-nums select-none"
                  >
                    {step.index}
                  </span>
                </div>

                <div className="col-span-8">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="hud-mono text-[var(--text)]">{step.name}</span>
                    <span className="hud-mono text-[var(--text-3)]">·</span>
                    <span className="hud-mono text-[var(--text-2)]">{step.duration}</span>
                  </div>
                  <p className="max-w-[38ch] font-sans text-[20px] leading-[1.4] text-[var(--text)]">
                    {step.description}
                  </p>
                  <ProcessMetaColumns step={step} />
                </div>
              </div>

              <div className="mt-10">
                <ViewfinderFrame active className="w-full">
                  <div className="h-[200px] w-full bg-[var(--surface)]/40 p-3">
                    <ProcessIllustration type={step.id} active />
                  </div>
                </ViewfinderFrame>
              </div>
            </motion.article>
          ))}

          <div className="mt-8 flex justify-end">
            <span
              className="text-[14px] leading-none text-[var(--text-2)]"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              then repeat
            </span>
          </div>
        </div>

        {/* MOBILE (< 768px): Stacked steps with 1px border between */}
        <div className="mt-12 md:hidden">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.article
              key={step.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`${idx > 0 ? 'border-t border-[var(--border)] pt-12' : ''} ${
                idx < PROCESS_STEPS.length - 1 ? 'pb-12' : 'pb-2'
              }`}
            >
              <div className="flex items-end justify-between gap-4">
                <span
                  style={{
                    color: 'transparent',
                    WebkitTextStroke: '1px var(--text-2)',
                  }}
                  className="font-sans text-[88px] leading-[0.85] font-medium tracking-[-0.04em] tabular-nums select-none"
                >
                  {step.index}
                </span>
                <div className="flex flex-col items-end pb-1 text-right">
                  <span className="hud-mono text-[var(--text)]">{step.name}</span>
                  <span className="hud-mono mt-1 text-[11px] text-[var(--text-2)]">
                    {step.duration}
                  </span>
                </div>
              </div>

              <p className="mt-6 max-w-[34ch] font-sans text-[18px] leading-[1.45] text-[var(--text)]">
                {step.description}
              </p>

              <div className="mt-7">
                <ViewfinderFrame active className="w-full">
                  <div className="h-[160px] w-full bg-[var(--surface)]/40 p-2">
                    <ProcessIllustration type={step.id} active />
                  </div>
                </ViewfinderFrame>
              </div>

              <ProcessMetaColumns step={step} />
            </motion.article>
          ))}

          <div className="mt-8 flex justify-end">
            <span
              className="text-[14px] leading-none text-[var(--text-2)]"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              then repeat
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
