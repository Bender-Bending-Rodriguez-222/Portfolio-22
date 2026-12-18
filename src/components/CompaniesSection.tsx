import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { COMPANIES, CAREER_STATS, type Company, type CareerStat } from '@/src/data/companies';
import { SectionHeader } from './SectionHeader';
import { Container } from './Container';

function formatCellIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}

function WordmarkContent({ company }: { company: Company }) {
  if (company.logo) {
    return (
      <img
        src={company.logo}
        alt={company.name}
        referrerPolicy="no-referrer"
        className="max-h-7 max-w-[140px] object-contain grayscale opacity-55 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100"
      />
    );
  }

  switch (company.wordmarkStyle) {
    case 'bold-tight':
      return (
        <span className="font-sans text-[18px] font-bold tracking-[-0.04em] uppercase md:text-[21px] xl:text-[20px]">
          {company.name}
        </span>
      );
    case 'light-wide':
      return (
        <span className="font-sans text-[17px] font-normal tracking-[0.16em] uppercase md:text-[20px] xl:text-[18px]">
          {company.name}
        </span>
      );
    case 'italic':
      return (
        <span className="font-sans text-[19px] font-medium tracking-[-0.02em] italic uppercase md:text-[22px] xl:text-[21px]">
          {company.name}
        </span>
      );
    case 'mono':
      return (
        <span className="font-mono text-[14px] font-medium tracking-[0.04em] uppercase md:text-[16px] xl:text-[15px]">
          {company.name}
        </span>
      );
    case 'geometric-mark':
      return (
        <span className="inline-flex items-center gap-2 font-sans text-[18px] font-medium tracking-[-0.01em] uppercase md:text-[20px] xl:text-[19px]">
          <span
            aria-hidden="true"
            className="relative inline-flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full border border-current md:h-[16px] md:w-[16px]"
          >
            <span className="h-[5px] w-[5px] rounded-full bg-current" />
          </span>
          <span>{company.name}</span>
        </span>
      );
    case 'lowercase':
      return (
        <span className="font-sans text-[21px] font-semibold tracking-[-0.045em] lowercase md:text-[25px] xl:text-[24px]">
          {company.name.toLowerCase()}
        </span>
      );
  }
}

interface CompanyCellProps {
  company: Company;
  index: number;
  isGridInView: boolean;
}

function CompanyCell({ company, index, isGridInView }: CompanyCellProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isActive, setIsActive] = useState(false);
  const [flickerKey, setFlickerKey] = useState(0);

  const handleActivate = () => {
    setIsActive(true);
    if (!prefersReducedMotion) {
      setFlickerKey((k) => k + 1);
    }
  };

  const handleDeactivate = () => {
    setIsActive(false);
  };

  // Responsive internal hairline dividers (no outer box)
  // Mobile (2 cols × 3 rows): right border on col 0, bottom border on rows 0 & 1
  // Tablet (3 cols × 2 rows): right border on cols 0 & 1, bottom border on row 0
  // Desktop (6 cols × 1 row): right border on cols 0..4, no bottom border
  const mobileRight = index % 2 === 0 ? 'border-r' : 'border-r-0';
  const mobileBottom = index < 4 ? 'border-b' : 'border-b-0';
  const tabletRight = index % 3 < 2 ? 'md:border-r' : 'md:border-r-0';
  const tabletBottom = index < 3 ? 'md:border-b' : 'md:border-b-0';
  const desktopRight = index < COMPANIES.length - 1 ? 'xl:border-r' : 'xl:border-r-0';
  const desktopBottom = 'xl:border-b-0';

  const cellClasses = `group relative flex h-[120px] flex-col justify-between p-4 outline-none transition-colors duration-200 md:h-[180px] md:p-5 xl:h-[200px] border-[var(--border)] ${mobileRight} ${mobileBottom} ${tabletRight} ${tabletBottom} ${desktopRight} ${desktopBottom}`;

  const content = (
    <>
      {/* Animated corner crop marks */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t border-l border-[var(--text-2)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isActive
            ? 'translate-x-0 translate-y-0 opacity-100'
            : '-translate-x-1 -translate-y-1 opacity-0'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 border-t border-r border-[var(--text-2)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isActive
            ? 'translate-x-0 translate-y-0 opacity-100'
            : 'translate-x-1 -translate-y-1 opacity-0'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-[var(--text-2)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isActive
            ? 'translate-x-0 translate-y-0 opacity-100'
            : '-translate-x-1 translate-y-1 opacity-0'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-[var(--text-2)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isActive
            ? 'translate-x-0 translate-y-0 opacity-100'
            : 'translate-x-1 translate-y-1 opacity-0'
        }`}
      />

      {/* Top-left index */}
      <div className="flex items-start justify-between">
        <span
          className={`hud-mono px-1.5 py-0.5 transition-colors duration-200 ${
            isActive ? 'bg-[var(--text)] text-[var(--bg)]' : 'text-[var(--text-3)]'
          }`}
        >
          {formatCellIndex(index)}
        </span>
      </div>

      {/* Centered wordmark with brief chromatic aberration flicker */}
      <motion.div
        initial={
          prefersReducedMotion ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)' }
        }
        animate={
          isGridInView
            ? prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, filter: 'blur(0px)' }
            : undefined
        }
        transition={{
          duration: prefersReducedMotion ? 0.35 : 0.65,
          delay: prefersReducedMotion ? index * 0.04 : 0.1 + index * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative flex flex-1 items-center justify-center overflow-hidden px-1 text-center"
      >
        <div
          className={`relative inline-flex items-center justify-center transition-colors duration-300 ${
            isActive ? 'text-[var(--text)]' : 'text-[var(--text-3)]'
          }`}
        >
          <WordmarkContent company={company} />

          {/* Red/cyan quick chromatic flicker layers */}
          {!prefersReducedMotion && flickerKey > 0 && (
            <>
              <motion.div
                key={`r-${flickerKey}`}
                aria-hidden="true"
                initial={{ opacity: 0.7, x: -3 }}
                animate={{ opacity: [0.7, 0.45, 0], x: [-4, 2, 0] }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center text-[#ff3b3b] mix-blend-screen select-none"
              >
                <WordmarkContent company={company} />
              </motion.div>
              <motion.div
                key={`c-${flickerKey}`}
                aria-hidden="true"
                initial={{ opacity: 0.7, x: 3 }}
                animate={{ opacity: [0.7, 0.45, 0], x: [4, -2, 0] }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center text-[#00e5ff] mix-blend-screen select-none"
              >
                <WordmarkContent company={company} />
              </motion.div>
            </>
          )}
        </div>
      </motion.div>

      {/* Bottom-left years */}
      <div className="flex items-end justify-between">
        <span className="hud-mono text-[var(--text-3)]">{company.years}</span>
      </div>
    </>
  );

  if (company.url) {
    return (
      <motion.a
        href={company.url}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0 }}
        animate={isGridInView ? { opacity: 1 } : undefined}
        transition={{
          duration: 0.55,
          delay: prefersReducedMotion ? 0 : index * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        onMouseEnter={handleActivate}
        onMouseLeave={handleDeactivate}
        onFocus={handleActivate}
        onBlur={handleDeactivate}
        onTouchStart={handleActivate}
        onTouchEnd={() => window.setTimeout(handleDeactivate, 450)}
        className={cellClasses}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.div
      role="button"
      tabIndex={0}
      initial={{ opacity: 0 }}
      animate={isGridInView ? { opacity: 1 } : undefined}
      transition={{
        duration: 0.55,
        delay: prefersReducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={handleActivate}
      onMouseLeave={handleDeactivate}
      onFocus={handleActivate}
      onBlur={handleDeactivate}
      onClick={() => {
        if (!prefersReducedMotion) setFlickerKey((k) => k + 1);
        setIsActive(true);
        window.setTimeout(() => setIsActive(false), 600);
      }}
      className={`${cellClasses} cursor-default`}
    >
      {content}
    </motion.div>
  );
}

function CountUpStat({ stat, index }: { stat: CareerStat; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(() =>
    prefersReducedMotion ? stat.value : 0
  );

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(stat.value);
      return;
    }

    let rafId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(Math.round(eased * stat.value));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion, stat.value]);

  const formatted =
    stat.padLength > 0
      ? String(displayValue).padStart(stat.padLength, '0')
      : String(displayValue);

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: prefersReducedMotion ? 0.25 : 0.65,
        delay: prefersReducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`flex flex-col items-start py-7 md:py-0 ${
        index > 0 ? 'border-t border-[var(--border)] md:border-t-0' : ''
      }`}
    >
      <span className="font-sans text-[56px] leading-[0.9] font-medium tracking-[-0.04em] text-[var(--text)] tabular-nums md:text-[64px] xl:text-[96px]">
        {formatted}
        {stat.suffix}
      </span>
      <span className="hud-mono mt-3 text-[var(--text-2)]">{stat.label}</span>
    </motion.div>
  );
}

export function CompaniesSection() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const isGridInView = useInView(gridRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Previously worked with"
      className="relative z-10 w-full bg-[var(--bg)] py-24 md:pt-[160px] md:pb-[120px]"
    >
      <Container>
        <SectionHeader
          index="02"
          label="PREVIOUSLY WORKED WITH"
          meta="2018 — 2026"
        />

        {/* 6-cell hairline grid with one-shot vertical scan line */}
        <div ref={gridRef} className="relative overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {COMPANIES.map((company, idx) => (
              <CompanyCell
                key={company.name}
                company={company}
                index={idx}
                isGridInView={isGridInView}
              />
            ))}
          </div>

          {!prefersReducedMotion && isGridInView && (
            <motion.div
              aria-hidden="true"
              initial={{ left: '0%', opacity: 0.45 }}
              animate={{ left: '100%', opacity: [0.45, 0.4, 0] }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 z-20 w-px bg-[var(--text)]"
            />
          )}
        </div>

        {/* Bottom hairline divider closing the section row? Prompt says no outer box — keeping grid open and clean! */}

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-1 md:mt-20 md:grid-cols-12 md:items-end md:gap-8">
          <div className="grid grid-cols-1 md:col-span-9 md:grid-cols-3 md:gap-8 lg:col-span-10">
            {CAREER_STATS.map((stat, idx) => (
              <CountUpStat key={stat.label} stat={stat} index={idx} />
            ))}
          </div>

          {/* Far right decorative barcode strip + handwritten accent */}
          <div className="mt-2 flex flex-col items-start md:col-span-3 md:mt-0 md:items-end md:pb-1 lg:col-span-2">
            <div className="flex items-center gap-3">
              <span
                className="text-[14px] leading-none text-[var(--text-2)] whitespace-nowrap"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                &amp; counting
              </span>
              <span
                aria-hidden="true"
                className="hidden h-[14px] w-[52px] opacity-60 md:inline-block"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to right, var(--text-3) 0px, var(--text-3) 1px, transparent 1px, transparent 3px, var(--text-3) 3px, var(--text-3) 5px, transparent 5px, transparent 6px, var(--text-3) 6px, var(--text-3) 7px, transparent 7px, transparent 10px, var(--text-3) 10px, var(--text-3) 12px, transparent 12px, transparent 14px)',
                }}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
