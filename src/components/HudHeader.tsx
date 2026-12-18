import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG, type NavItem } from '@/src/data/siteConfig';
import { Container } from './Container';

function useLiveClock(timeZone: string) {
  const [clock, setClock] = useState({ time: '', tz: '' });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const timeFormatter = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      const tzFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone,
        timeZoneName: 'short',
      });
      const parts = tzFormatter.formatToParts(now);
      const tzName = parts.find((p) => p.type === 'timeZoneName')?.value ?? '';
      setClock({
        time: timeFormatter.format(now),
        tz: tzName,
      });
    };

    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return clock;
}

export function HudHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const { time, tz } = useLiveClock(SITE_CONFIG.timezone);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (item: NavItem) => {
    setMenuOpen(false);
    if (item.type === 'external') {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (item.type === 'route') {
      navigate(item.href);
      return;
    }
    // Anchor link
    const targetId = item.href.replace('#', '');
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }, 120);
      return;
    }
    const el = document.getElementById(targetId);
    el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-5 md:pt-7">
        <Container>
          {/* Desktop 3-zone HUD layout */}
          <div className="hidden grid-cols-12 items-start md:grid">
          {/* Top-left: Identity */}
          <div className="pointer-events-auto col-span-4 flex flex-col items-start">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })}
              className="group inline-flex flex-col items-start focus-visible:outline-offset-4"
            >
              <span className="hud-mono text-[var(--text)] transition-colors">
                {SITE_CONFIG.name}
              </span>
              <span className="hud-mono mt-0.5 text-[var(--text-2)]">
                {SITE_CONFIG.role}
              </span>
            </Link>
          </div>

          {/* Top-center: Availability & live clock */}
          <div className="pointer-events-auto col-span-4 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="status-dot-pulse inline-block h-[6px] w-[6px] rounded-full bg-[var(--accent)]"
              />
              <span className="hud-mono text-[var(--text)] whitespace-nowrap">
                {SITE_CONFIG.statusDesktop}
              </span>
            </div>
            <span className="hud-mono mt-0.5 text-[var(--text-2)] whitespace-nowrap">
              {time ? `${time} ${tz}` : '\u00A0'}
            </span>
          </div>

          {/* Top-right: Resume + vertical nav list */}
          <div className="pointer-events-auto col-span-4 flex items-start justify-end gap-8">
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hud-mono hud-invert text-[var(--text-2)] whitespace-nowrap shrink-0"
            >
              RESUME ↓
            </a>

            <nav aria-label="Primary navigation" className="flex flex-col items-end gap-0.5">
              {SITE_CONFIG.navItems.map((item) => {
                const isActive = item.type === 'route' && location.pathname === item.href;

                if (item.type === 'external') {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hud-mono hud-invert text-[var(--text-2)] whitespace-nowrap shrink-0"
                    >
                      {item.label}
                    </a>
                  );
                }

                if (item.type === 'route') {
                  return (
                    <Link
                      key={item.label}
                      to={item.href}
                      data-active={isActive ? 'true' : undefined}
                      className="hud-mono hud-invert text-[var(--text-2)] whitespace-nowrap shrink-0"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className="hud-mono hud-invert cursor-pointer text-[var(--text-2)] whitespace-nowrap shrink-0"
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Mobile HUD (< 768px) */}
        <div className="flex items-start justify-between md:hidden">
          <div className="pointer-events-auto flex flex-col items-start">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })}
              className="inline-flex flex-col items-start"
            >
              <span className="hud-mono text-[var(--text)]">{SITE_CONFIG.name}</span>
              <span className="hud-mono mt-0.5 text-[var(--text-2)]">{SITE_CONFIG.role}</span>
            </Link>
            <div className="mt-1.5 inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="status-dot-pulse inline-block h-[6px] w-[6px] rounded-full bg-[var(--accent)]"
              />
              <span className="hud-mono text-[11px] text-[var(--text-2)]">
                {SITE_CONFIG.statusMobile}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-overlay"
            className="hud-mono hud-invert pointer-events-auto min-h-[40px] cursor-pointer px-2 text-[var(--text)]"
          >
            MENU
          </button>
          </div>
        </Container>
      </header>

      {/* Mobile full-screen black menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] px-5 py-6 md:hidden"
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col items-start">
                <span className="hud-mono text-[var(--text)]">{SITE_CONFIG.name}</span>
                <span className="hud-mono mt-0.5 text-[var(--text-2)]">{SITE_CONFIG.role}</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="hud-mono hud-invert min-h-[40px] cursor-pointer px-2 text-[var(--text)]"
              >
                CLOSE
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {SITE_CONFIG.navItems
                .filter((item) => item.type !== 'external')
                .map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 + idx * 0.05,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className="font-sans text-left text-[13vw] leading-[0.95] font-medium tracking-[-0.03em] text-[var(--text)] uppercase transition-colors hover:text-[var(--accent)]"
                    >
                      {item.label}
                    </button>
                  </motion.div>
                ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-5">
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hud-mono hud-invert text-[var(--text-2)]"
              >
                LINKEDIN ↗
              </a>
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hud-mono hud-invert text-[var(--text-2)]"
              >
                RESUME ↓
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
