import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CASE_STUDIES } from '@/src/data/caseStudies';
import { SITE_CONFIG } from '@/src/data/siteConfig';
import { AberrationImage } from './AberrationImage';
import { ViewfinderFrame } from './ViewfinderFrame';
import { TitleMarquee } from './TitleMarquee';
import { CustomCursor } from './CustomCursor';
import { Container } from './Container';

function formatIndex(num: number): string {
  return String(num).padStart(3, '0');
}

export function HeroSection() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const mobileSliderRef = useRef<HTMLDivElement | null>(null);

  const count = CASE_STUDIES.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [aberrationSpike, setAberrationSpike] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  const prevIndexRef = useRef(0);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  // Track breakpoint for pinned desktop vs flat mobile slider
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Trigger brief chromatic aberration spike on active index change
  useEffect(() => {
    if (prevIndexRef.current === activeIndex) return;
    prevIndexRef.current = activeIndex;
    if (prefersReducedMotion) return;

    setAberrationSpike(true);
    const id = window.setTimeout(() => setAberrationSpike(false), 300);
    return () => window.clearTimeout(id);
  }, [activeIndex, prefersReducedMotion]);

  // Smoothly scroll desktop pinned hero to match a target slide index
  const scrollToCaseStudy = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(count - 1, index));

      if (!isDesktop) {
        setActiveIndex(clamped);
        const slider = mobileSliderRef.current;
        if (slider) {
          const slide = slider.children[clamped] as HTMLElement | undefined;
          slide?.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            inline: 'center',
            block: 'nearest',
          });
        }
        return;
      }

      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.offsetTop;
      const scrollable = Math.max(0, section.offsetHeight - window.innerHeight);
      const targetY =
        count > 1 ? sectionTop + (clamped / (count - 1)) * scrollable : sectionTop;

      isProgrammaticScrollRef.current = true;
      setActiveIndex(clamped);

      window.scrollTo({
        top: targetY,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });

      if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 650);
    },
    [count, isDesktop, prefersReducedMotion]
  );

  // Sync activeIndex with scroll position on desktop
  useEffect(() => {
    if (!isDesktop) return;

    const handleScroll = () => {
      setHasScrolled(window.scrollY > 24);
      if (isProgrammaticScrollRef.current) return;

      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const rawProgress = -rect.top / scrollable;
      const progress = Math.max(0, Math.min(1, rawProgress));
      const nextIndex = count > 1 ? Math.round(progress * (count - 1)) : 0;

      setActiveIndex((prev) => (prev !== nextIndex ? nextIndex : prev));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [count, isDesktop]);

  // Arrow key navigation when inside the hero viewport
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      const section = sectionRef.current;
      if (isDesktop && section) {
        const rect = section.getBoundingClientRect();
        // Only intercept arrows while the hero is actively on screen
        if (rect.bottom < window.innerHeight * 0.45 || rect.top > window.innerHeight * 0.5) {
          return;
        }
      }

      if (e.key === 'ArrowDown' || (e.key === 'ArrowRight' && !isDesktop)) {
        if (activeIndex < count - 1) {
          e.preventDefault();
          scrollToCaseStudy(activeIndex + 1);
        }
      } else if (e.key === 'ArrowUp' || (e.key === 'ArrowLeft' && !isDesktop)) {
        if (activeIndex > 0) {
          e.preventDefault();
          scrollToCaseStudy(activeIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, count, isDesktop, scrollToCaseStudy]);

  // Sync activeIndex with horizontal scroll on mobile slider
  const handleMobileScroll = () => {
    const slider = mobileSliderRef.current;
    if (!slider) return;
    const center = slider.scrollLeft + slider.clientWidth / 2;
    let closest = 0;
    let minDist = Number.POSITIVE_INFINITY;

    Array.from(slider.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(elCenter - center);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });

    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  const activeStudy = CASE_STUDIES[activeIndex] ?? CASE_STUDIES[0];

  return (
    <section
      ref={sectionRef}
      aria-label="Featured Case Studies"
      className="relative w-full"
      style={isDesktop ? { height: `${Math.max(1, count) * 100}vh` } : undefined}
    >
      <CustomCursor visible={isDesktop && isCardHovered} label="VIEW" />

      {/* DESKTOP STICKY SHOWCASE */}
      <div className="sticky top-0 hidden h-screen w-full overflow-hidden md:block">
        {/* Giant background repeating title marquee */}
        <TitleMarquee title={activeStudy.title} />

        {/* Constrained 1100px HUD overlay aligned to global column */}
        <Container className="pointer-events-none absolute inset-0 z-20 flex h-full flex-col justify-between py-7">
          <div className="flex flex-1 items-center justify-between">
            {/* Middle-left: zero-padded counter */}
            <div className="bg-transparent select-none">
              <span className="hud-mono bg-transparent text-[var(--text)]" aria-live="polite">
                {formatIndex(activeIndex + 1)}
              </span>
              <span className="hud-mono bg-transparent text-[var(--text-2)]">
                {' '}
                / {formatIndex(count)}
              </span>
            </div>

            {/* Middle-right: Copyright year */}
            <div className="bg-transparent select-none">
              <span className="hud-mono bg-transparent text-[var(--text-2)]">
                © {SITE_CONFIG.year}
              </span>
            </div>
          </div>

          {/* Bottom row inside 1100px column */}
          <div className="pointer-events-auto grid grid-cols-12 items-end gap-4">
            {/* Bottom-left: Two-column project index */}
            <div className="col-span-5">
              <div role="tablist" aria-label="Case study index" className="flex flex-col gap-1.5">
                {CASE_STUDIES.map((study, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={study.slug}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => scrollToCaseStudy(idx)}
                      className="group grid cursor-pointer grid-cols-[minmax(88px,auto)_auto] items-center justify-start gap-4 text-left focus-visible:outline-offset-4"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className={`hud-mono px-1.5 py-0.5 transition-colors duration-200 ${
                            isActive
                              ? 'bg-[var(--text)] text-[var(--bg)]'
                              : 'text-[var(--text-2)] group-hover:text-[var(--text)]'
                          }`}
                        >
                          {study.title}
                        </span>
                        {isActive && (
                          <motion.span
                            layoutId="index-barcode"
                            aria-hidden="true"
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="barcode-strip"
                          />
                        )}
                      </span>
                      <span
                        className={`hud-mono whitespace-nowrap transition-colors duration-200 ${
                          isActive
                            ? 'text-[var(--text)]'
                            : 'text-[var(--text-3)] group-hover:text-[var(--text-2)]'
                        }`}
                      >
                        {study.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom-center: Scroll hint */}
            <motion.div
              aria-hidden={hasScrolled}
              animate={{ opacity: hasScrolled ? 0 : 1, y: hasScrolled ? 6 : 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none col-span-2 flex justify-center pb-0.5"
            >
              <span className="hud-mono text-[var(--text-2)] whitespace-nowrap">
                SCROLL ↓
              </span>
            </motion.div>

            {/* Bottom-right: Active project summary & CTAs */}
            <div className="col-span-5 flex flex-col items-end">
              <div className="flex w-full max-w-[300px] flex-col items-start">
                <span
                  className="mb-2 text-[14px] leading-none text-[var(--text-2)]"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  {SITE_CONFIG.greetingAccent}
                </span>

                <div className="min-h-[3.4rem]">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeStudy.slug}
                      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.2 : 0.38,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="max-w-[28ch] font-sans text-[16px] leading-[1.4] text-[var(--text)] md:text-[17px]"
                    >
                      {activeStudy.summary}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-5">
                  <Link
                    to={`/work/${activeStudy.slug}`}
                    className="hud-mono hud-invert -ml-1.5 text-[var(--text)] whitespace-nowrap"
                  >
                    VIEW CASE STUDY →
                  </Link>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hud-mono email-cta-link whitespace-nowrap"
                  >
                    EMAIL ME ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Center 3D vertical drum carousel */}
        <div
          className="absolute inset-0 z-10 flex items-center justify-center"
          style={{
            perspective: prefersReducedMotion ? 'none' : '1400px',
            perspectiveOrigin: '50% 50%',
          }}
        >
          <div
            className="relative flex aspect-[16/10] w-[min(45vw,640px)] min-w-[360px] items-center justify-center"
            style={{ transformStyle: prefersReducedMotion ? 'flat' : 'preserve-3d' }}
          >
            {CASE_STUDIES.map((study, idx) => {
              const delta = idx - activeIndex;
              const isActive = delta === 0;
              const isPrev = delta === -1;
              const isNext = delta === 1;
              const isVisible = Math.abs(delta) <= 1;

              const animateState = prefersReducedMotion
                ? {
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 0.98,
                    y: '0%',
                    z: 0,
                    rotateX: 0,
                  }
                : {
                    opacity: isActive ? 1 : isPrev || isNext ? 0.34 : 0,
                    scale: isActive ? 1 : isPrev || isNext ? 0.84 : 0.72,
                    y: isActive ? '0%' : isPrev ? '-66%' : isNext ? '66%' : delta < 0 ? '-115%' : '115%',
                    z: isActive ? 0 : isPrev || isNext ? -170 : -320,
                    rotateX: isActive ? 0 : isPrev ? 40 : isNext ? -40 : delta < 0 ? 58 : -58,
                  };

              return (
                <motion.div
                  key={study.slug}
                  aria-hidden={!isVisible}
                  animate={animateState}
                  transition={{
                    duration: prefersReducedMotion ? 0.45 : 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    transformStyle: 'preserve-3d',
                    pointerEvents: isVisible ? 'auto' : 'none',
                    zIndex: isActive ? 20 : isPrev || isNext ? 10 : 0,
                  }}
                  className="absolute inset-0"
                >
                  <ViewfinderFrame
                    active={isActive}
                    topLeftLabel={study.roles[0]}
                    bottomRightLabel={study.roles[1]}
                    className="h-full w-full"
                  >
                    <button
                      type="button"
                      tabIndex={isVisible ? 0 : -1}
                      aria-label={
                        isActive
                          ? `View ${study.title} case study`
                          : `Focus ${study.title} case study`
                      }
                      onClick={() => {
                        if (isActive) {
                          setIsCardHovered(false);
                          navigate(`/work/${study.slug}`);
                        } else {
                          scrollToCaseStudy(idx);
                        }
                      }}
                      onMouseEnter={() => {
                        if (isActive) setIsCardHovered(true);
                      }}
                      onMouseLeave={() => {
                        if (isActive) setIsCardHovered(false);
                      }}
                      className={`group block h-full w-full overflow-hidden bg-[var(--surface)] text-left focus-visible:outline-[var(--accent)] ${
                        isActive ? 'cursor-none' : 'cursor-pointer'
                      }`}
                    >
                      <AberrationImage
                        src={study.image}
                        alt={study.alt}
                        title={study.title}
                        isActive={isActive}
                        isHovered={isActive && isCardHovered}
                        aberrationSpike={isActive && aberrationSpike}
                      />
                    </button>
                  </ViewfinderFrame>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBILE LAYOUT (< 768px) — Flat swipeable horizontal slider, no pinned scroll */}
      <div className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip pt-28 pb-10 md:hidden">
        {/* Background giant title behind slider */}
        <div className="pointer-events-none absolute inset-x-0 top-[41%] z-[5] -translate-y-1/2">
          <TitleMarquee title={activeStudy.title} />
        </div>

        {/* Counter above card */}
        <div className="relative z-20 mb-4 flex items-center justify-center bg-transparent px-5 select-none">
          <span className="hud-mono bg-transparent text-[var(--text)]" aria-live="polite">
            {formatIndex(activeIndex + 1)}
          </span>
          <span className="hud-mono bg-transparent text-[var(--text-2)]">
            {' '}
            / {formatIndex(count)}
          </span>
        </div>

        {/* Swipeable 1-card-at-a-time horizontal slider */}
        <div
          ref={mobileSliderRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar relative z-10 flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-[6vw] py-10"
        >
          {CASE_STUDIES.map((study, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={study.slug} className="w-[88vw] shrink-0 snap-center">
                <ViewfinderFrame
                  active={isActive}
                  topLeftLabel={study.roles[0]}
                  bottomRightLabel={study.roles[1]}
                  className="aspect-[16/10] w-full"
                >
                  <button
                    type="button"
                    aria-label={`View ${study.title} case study`}
                    onClick={() => navigate(`/work/${study.slug}`)}
                    className="block h-full w-full overflow-hidden bg-[var(--surface)] text-left"
                  >
                    <AberrationImage
                      src={study.image}
                      alt={study.alt}
                      title={study.title}
                      isActive={isActive}
                      aberrationSpike={isActive && aberrationSpike}
                    />
                  </button>
                </ViewfinderFrame>
              </div>
            );
          })}
        </div>

        {/* Mobile bottom active summary & links */}
        <div className="relative z-20 mt-2 flex flex-col items-start px-5">
          <div className="mb-3 flex items-center gap-2">
            {CASE_STUDIES.map((study, idx) => (
              <button
                key={study.slug}
                type="button"
                aria-label={`Show ${study.title}`}
                onClick={() => scrollToCaseStudy(idx)}
                className={`h-[2px] cursor-pointer transition-all duration-300 ${
                  idx === activeIndex ? 'w-7 bg-[var(--text)]' : 'w-3 bg-[var(--border)]'
                }`}
              />
            ))}
          </div>

          <span
            className="mb-2 text-[14px] leading-none text-[var(--text-2)]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {SITE_CONFIG.greetingAccent}
          </span>

          <div className="min-h-[3.2rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeStudy.slug}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -4 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[32ch] font-sans text-[16px] leading-[1.45] text-[var(--text)]"
              >
                {activeStudy.summary}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-6">
            <Link
              to={`/work/${activeStudy.slug}`}
              className="hud-mono hud-invert -ml-1.5 min-h-[40px] text-[var(--text)] whitespace-nowrap"
            >
              VIEW CASE STUDY →
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hud-mono email-cta-link min-h-[40px] whitespace-nowrap"
            >
              EMAIL ME ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
