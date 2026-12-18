import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { CASE_STUDIES, type CaseStudy } from '@/src/data/caseStudies';
import { SectionHeader } from './SectionHeader';
import { ViewfinderFrame } from './ViewfinderFrame';
import { Container } from './Container';

function formatRowNo(index: number): string {
  return String(index + 1).padStart(2, '0');
}

const SCRAMBLE_CHARS = '0123456789+%−×#';

function ScrambleOutcome({
  value,
  shouldPlay,
  className = '',
}: {
  value: string;
  shouldPlay: boolean;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (!shouldPlay || hasPlayedRef.current || prefersReducedMotion) {
      if (prefersReducedMotion) setDisplay(value);
      return;
    }

    hasPlayedRef.current = true;
    const duration = 600;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);

      const next = value
        .split('')
        .map((char, idx) => {
          const lockThreshold = (idx + 1) / (value.length + 0.5);
          if (progress >= lockThreshold) return char;
          const randIndex = Math.floor(Math.random() * SCRAMBLE_CHARS.length);
          return SCRAMBLE_CHARS[randIndex];
        })
        .join('');

      setDisplay(next);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldPlay, value, prefersReducedMotion]);

  return (
    <span className={`tabular-nums ${className}`} aria-label={value}>
      {display}
    </span>
  );
}

interface FloatingPreviewProps {
  study: CaseStudy | null;
  pointerX: number;
  pointerY: number;
  speed: number;
  fixedTop?: number;
}

function FloatingPreview({
  study,
  pointerX,
  pointerY,
  speed,
  fixedTop,
}: FloatingPreviewProps) {
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(pointerX);
  const rawY = useMotionValue(pointerY);
  const smoothX = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.55 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 28, mass: 0.55 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    // Clamp horizontally so the 360px preview never covers the right OUTCOME column
    const previewWidth = 360;
    const outcomeSafeZone = 290;
    const maxLeft = Math.max(32, window.innerWidth - outcomeSafeZone - previewWidth);
    const clampedX = Math.max(32, Math.min(maxLeft, pointerX - previewWidth * 0.45));
    const clampedY = Math.max(96, Math.min(window.innerHeight - 250, pointerY - 125));
    rawX.set(clampedX);
    rawY.set(clampedY);
  }, [pointerX, pointerY, prefersReducedMotion, rawX, rawY]);

  const fringeOffset = prefersReducedMotion ? 0 : Math.min(9, 1.5 + speed * 0.16);
  const fringeOpacity = prefersReducedMotion ? 0 : Math.min(0.55, 0.14 + speed * 0.01);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={
            prefersReducedMotion
              ? {
                  position: 'fixed',
                  left: '44%',
                  top: Math.max(120, (fixedTop ?? 240) - 90),
                  width: 340,
                }
              : {
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  x: smoothX,
                  y: smoothY,
                  width: 360,
                }
          }
          className="pointer-events-none z-30"
        >
          <span className="hud-mono mb-2.5 block text-[var(--text)]">
            VIEW CASE STUDY
          </span>

          <div className="relative aspect-[16/10] w-full bg-[var(--surface)] shadow-2xl">
            {/* Viewfinder crop marks */}
            <span className="pointer-events-none absolute -top-2 -left-2 h-3 w-3 border-t border-l border-[var(--text-2)]" />
            <span className="pointer-events-none absolute -top-2 -right-2 h-3 w-3 border-t border-r border-[var(--text-2)]" />
            <span className="pointer-events-none absolute -bottom-2 -left-2 h-3 w-3 border-b border-l border-[var(--text-2)]" />
            <span className="pointer-events-none absolute -bottom-2 -right-2 h-3 w-3 border-b border-r border-[var(--text-2)]" />

            <div className="relative h-full w-full overflow-hidden bg-[var(--surface)]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={study.slug}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 1 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.2 : 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 h-full w-full"
                >
                  <img
                    src={study.thumbnail}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover grayscale contrast-[1.06] brightness-[0.94]"
                  />

                  {!prefersReducedMotion && (
                    <>
                      <img
                        src={study.thumbnail}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-screen transition-transform duration-150"
                        style={{
                          transform: `translate3d(${-fringeOffset}px, 0, 0)`,
                          opacity: fringeOpacity,
                          filter:
                            'grayscale(100%) sepia(100%) hue-rotate(-50deg) saturate(420%) contrast(1.1)',
                        }}
                      />
                      <img
                        src={study.thumbnail}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-screen transition-transform duration-150"
                        style={{
                          transform: `translate3d(${fringeOffset}px, 0, 0)`,
                          opacity: fringeOpacity,
                          filter:
                            'grayscale(100%) sepia(100%) hue-rotate(135deg) saturate(420%) contrast(1.1)',
                        }}
                      />
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 border border-white/[0.08]" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface DesktopRowProps {
  study: CaseStudy;
  index: number;
  hoveredSlug: string | null;
  onHoverStart: (study: CaseStudy, rectTop: number) => void;
  onHoverEnd: () => void;
  canHover: boolean;
}

function DesktopWorkRow({
  study,
  index,
  hoveredSlug,
  onHoverStart,
  onHoverEnd,
  canHover,
}: DesktopRowProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(rowRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  const isHovered = hoveredSlug === study.slug;
  const isDimmed = hoveredSlug !== null && !isHovered;

  return (
    <div
      ref={rowRef}
      className={`relative transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isDimmed ? 'opacity-35' : 'opacity-100'
      }`}
    >
      <Link
        to={`/work/${study.slug}`}
        onMouseEnter={(e) => {
          if (!canHover) return;
          const rect = e.currentTarget.getBoundingClientRect();
          onHoverStart(study, rect.top + rect.height / 2);
        }}
        onMouseLeave={() => {
          if (!canHover) return;
          onHoverEnd();
        }}
        onFocus={(e) => {
          if (!canHover) return;
          const rect = e.currentTarget.getBoundingClientRect();
          onHoverStart(study, rect.top + rect.height / 2);
        }}
        onBlur={() => {
          if (!canHover) return;
          onHoverEnd();
        }}
        className="group relative grid min-h-[160px] grid-cols-[60px_minmax(0,2.4fr)_minmax(140px,1.4fr)_185px] items-center gap-5 py-7 outline-none focus-visible:outline-[var(--accent)] xl:grid-cols-[80px_minmax(250px,2.2fr)_minmax(150px,1.4fr)_96px_118px_190px]"
      >
        {/* NO. + hover-only sliding barcode */}
        <div className="flex items-center gap-2 self-start pt-2 overflow-hidden">
          <span
            className={`hud-mono shrink-0 px-1.5 py-0.5 transition-colors duration-200 ${
              isHovered
                ? 'bg-[var(--text)] text-[var(--bg)]'
                : 'text-[var(--text-3)]'
            }`}
          >
            {formatRowNo(index)}
          </span>
          <span
            aria-hidden="true"
            className={`barcode-strip hidden h-[9px] shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] xl:inline-block ${
              isHovered
                ? 'w-[26px] translate-x-0 opacity-85'
                : 'w-0 -translate-x-2 opacity-0'
            }`}
          />
        </div>

        {/* PROJECT: Giant masked title + category */}
        <div className="overflow-hidden">
          <div
            className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isHovered && !prefersReducedMotion ? 'translate-x-4' : 'translate-x-0'
            }`}
          >
            <div className="overflow-hidden">
              <motion.h3
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { y: '100%', opacity: 0.4 }
                }
                animate={
                  isInView
                    ? prefersReducedMotion
                      ? { opacity: 1 }
                      : { y: '0%', opacity: 1 }
                    : undefined
                }
                transition={{
                  duration: prefersReducedMotion ? 0.3 : 0.72,
                  delay: prefersReducedMotion ? 0 : 0.08 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-sans text-[54px] leading-[0.9] font-semibold tracking-[-0.03em] text-[var(--text)] uppercase xl:text-[72px]"
              >
                {study.title}
              </motion.h3>
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : undefined}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : 0.24 + index * 0.1,
              }}
              className="hud-mono mt-2.5 block text-[var(--text-2)]"
            >
              {study.category}
            </motion.span>
          </div>
        </div>

        {/* ROLE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{
            duration: 0.5,
            delay: prefersReducedMotion ? 0 : 0.26 + index * 0.1,
          }}
          className="flex flex-col gap-1"
        >
          {study.roles.map((role) => (
            <span key={role} className="hud-mono text-[var(--text-2)]">
              {role}
            </span>
          ))}
        </motion.div>

        {/* TIMELINE (desktop >= 1200px only) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{
            duration: 0.5,
            delay: prefersReducedMotion ? 0 : 0.3 + index * 0.1,
          }}
          className="hidden flex-col gap-1 xl:flex"
        >
          <span className="hud-mono text-[var(--text-2)] whitespace-nowrap">
            {study.timeline}
          </span>
          <span className="hud-mono text-[var(--text-3)] whitespace-nowrap">
            {study.team}
          </span>
        </motion.div>

        {/* PLATFORM (desktop >= 1200px only) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{
            duration: 0.5,
            delay: prefersReducedMotion ? 0 : 0.34 + index * 0.1,
          }}
          className="hidden xl:block"
        >
          <span className="hud-mono text-[var(--text-2)]">{study.platform}</span>
        </motion.div>

        {/* OUTCOME + rotating arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : undefined}
          transition={{
            duration: 0.5,
            delay: prefersReducedMotion ? 0 : 0.38 + index * 0.1,
          }}
          className="flex items-center justify-between gap-4 pl-2"
        >
          <div className="flex flex-col items-start">
            <ScrambleOutcome
              value={study.outcomeValue}
              shouldPlay={isInView}
              className="font-sans text-[42px] leading-[0.95] font-medium tracking-[-0.03em] text-[var(--text)] xl:text-[48px]"
            />
            <span className="hud-mono mt-1.5 text-[11px] text-[var(--text-2)]">
              {study.outcomeLabel}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="hud-mono inline-block shrink-0 text-[16px] text-[var(--text-2)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45 group-hover:text-[var(--text)]"
          >
            →
          </span>
        </motion.div>
      </Link>

      {/* Bottom hairline divider drawing left -> right */}
      <div className="relative h-px w-full overflow-hidden">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { scaleX: 0 }}
          animate={
            isInView
              ? prefersReducedMotion
                ? { opacity: 1 }
                : { scaleX: 1 }
              : undefined
          }
          transition={{
            duration: prefersReducedMotion ? 0.25 : 0.78,
            delay: prefersReducedMotion ? 0 : index * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: 'left center' }}
          className="h-px w-full bg-[var(--border)]"
        />
      </div>
    </div>
  );
}

function MobileWorkCard({
  study,
  index,
}: {
  study: CaseStudy;
  index: number;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: prefersReducedMotion ? 0.3 : 0.6,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`flex flex-col ${
        index > 0 ? 'border-t border-[var(--border)] pt-14' : ''
      } ${index < CASE_STUDIES.length - 1 ? 'pb-14' : 'pb-4'}`}
    >
      {/* Top row: index left, outcome right */}
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <span className="hud-mono text-[var(--text-3)]">{formatRowNo(index)}</span>
        <div className="flex items-baseline gap-2 text-right">
          <ScrambleOutcome
            value={study.outcomeValue}
            shouldPlay={isInView}
            className="font-sans text-[28px] leading-none font-medium tracking-[-0.03em] text-[var(--text)]"
          />
          <span className="hud-mono text-[11px] text-[var(--text-2)]">
            {study.outcomeLabel}
          </span>
        </div>
      </div>

      {/* Full-width 16:10 thumbnail with crop marks */}
      <Link
        to={`/work/${study.slug}`}
        className="block w-full focus-visible:outline-[var(--accent)]"
      >
        <ViewfinderFrame active className="aspect-[16/10] w-full">
          <div className="h-full w-full overflow-hidden bg-[var(--surface)]">
            <img
              src={study.thumbnail}
              alt={study.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover grayscale contrast-[1.06] brightness-[0.94]"
            />
          </div>
        </ViewfinderFrame>
      </Link>

      {/* Title & metadata */}
      <h3 className="mt-7 font-sans text-[48px] leading-[0.9] font-semibold tracking-[-0.03em] text-[var(--text)] uppercase">
        {study.title}
      </h3>
      <span className="hud-mono mt-2 text-[var(--text-2)]">{study.category}</span>

      <p className="hud-mono mt-4 text-[11px] leading-[1.6] text-[var(--text-2)]">
        {study.roles[0]} · {study.timeline} · {study.platform}
      </p>

      <div className="mt-5">
        <Link
          to={`/work/${study.slug}`}
          className="hud-mono hud-invert -ml-1.5 min-h-[40px] text-[var(--text)]"
        >
          VIEW CASE STUDY →
        </Link>
      </div>
    </motion.article>
  );
}

export function SelectedWorkSection() {
  const prefersReducedMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const [hoveredStudy, setHoveredStudy] = useState<CaseStudy | null>(null);
  const [fixedTop, setFixedTop] = useState<number>(240);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [speed, setSpeed] = useState(0);

  const lastPointerRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const decayTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handleSectionPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canHover || prefersReducedMotion) return;

    const now = performance.now();
    const prev = lastPointerRef.current;
    if (prev) {
      const dt = Math.max(8, now - prev.time);
      const dist = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
      const instantSpeed = (dist / dt) * 16;
      setSpeed(instantSpeed);
    }
    lastPointerRef.current = { x: e.clientX, y: e.clientY, time: now };
    setPointer({ x: e.clientX, y: e.clientY });

    if (decayTimeoutRef.current) window.clearTimeout(decayTimeoutRef.current);
    decayTimeoutRef.current = window.setTimeout(() => {
      setSpeed(0);
    }, 110);
  };

  const countLabel = String(CASE_STUDIES.length).padStart(2, '0');

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="work"
      aria-label="Selected Work"
      onPointerMove={handleSectionPointerMove}
      onMouseLeave={() => setHoveredStudy(null)}
      className="relative z-10 w-full bg-[var(--bg)] py-24 md:pt-[160px] md:pb-[120px]"
    >
      <Container>
        <SectionHeader
          index="03"
          label="SELECTED WORK"
          meta={`${countLabel} CASE STUDIES`}
        />

        {/* Intro row */}
        <div className="mt-12 flex flex-col justify-between gap-6 md:mt-16 md:flex-row md:items-end">
          <p className="max-w-[18ch] font-sans text-[28px] leading-[1.08] font-medium tracking-[-0.03em] text-[var(--text)] md:text-[36px] xl:text-[40px]">
            Three products, from first interview to shipped.
          </p>
          <span className="hud-mono hidden text-[var(--text-2)] md:block">
            SCROLL OR HOVER TO PREVIEW
          </span>
        </div>

        {/* DESKTOP & TABLET INDEX */}
        <div className="mt-14 hidden md:block">
          {/* Column labels header row */}
          <div className="grid grid-cols-[60px_minmax(0,2.4fr)_minmax(140px,1.4fr)_185px] items-center gap-5 border-b border-[var(--border)] pb-3 xl:grid-cols-[80px_minmax(250px,2.2fr)_minmax(150px,1.4fr)_96px_118px_190px]">
            <span className="hud-mono text-[11px] text-[var(--text-3)]">
              NO.
            </span>
            <span className="hud-mono text-[11px] text-[var(--text-3)]">
              PROJECT
            </span>
            <span className="hud-mono text-[11px] text-[var(--text-3)]">
              ROLE
            </span>
            <span className="hud-mono hidden text-[11px] text-[var(--text-3)] xl:block">
              TIMELINE
            </span>
            <span className="hud-mono hidden text-[11px] text-[var(--text-3)] xl:block">
              PLATFORM
            </span>
            <span className="hud-mono pl-2 text-[11px] text-[var(--text-3)]">
              OUTCOME
            </span>
          </div>

          {/* Rows */}
          <div>
            {CASE_STUDIES.map((study, idx) => (
              <DesktopWorkRow
                key={study.slug}
                study={study}
                index={idx}
                hoveredSlug={hoveredStudy?.slug ?? null}
                onHoverStart={(s, top) => {
                  setHoveredStudy(s);
                  setFixedTop(top);
                }}
                onHoverEnd={() => setHoveredStudy(null)}
                canHover={canHover}
              />
            ))}
          </div>
        </div>

        {/* MOBILE STACKED CARDS (< 768px) */}
        <div className="mt-12 md:hidden">
          {CASE_STUDIES.map((study, idx) => (
            <MobileWorkCard key={study.slug} study={study} index={idx} />
          ))}
        </div>

        {/* Bottom row */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <button
            type="button"
            onClick={scrollToProjects}
            className="hud-mono hud-invert -ml-1.5 cursor-pointer text-[var(--text-2)]"
          >
            MORE WORK BELOW — ADDITIONAL PROJECTS ↓
          </button>
          <span
            className="text-[14px] leading-none text-[var(--text-2)]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            the process is the point
          </span>
        </div>
      </Container>

      {/* Floating preview overlay (desktop/tablet fine pointer only) */}
      {canHover && (
        <FloatingPreview
          study={hoveredStudy}
          pointerX={pointer.x}
          pointerY={pointer.y}
          speed={speed}
          fixedTop={fixedTop}
        />
      )}
    </section>
  );
}
