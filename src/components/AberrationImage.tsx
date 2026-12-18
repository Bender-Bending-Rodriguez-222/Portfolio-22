import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AberrationImageProps {
  src: string;
  alt: string;
  title: string;
  isActive?: boolean;
  isHovered?: boolean;
  aberrationSpike?: boolean;
  className?: string;
}

export function AberrationImage({
  src,
  alt,
  title,
  isActive = true,
  isHovered = false,
  aberrationSpike = false,
  className = '',
}: AberrationImageProps) {
  const [hasError, setHasError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const redOffset = prefersReducedMotion
    ? 0
    : aberrationSpike
      ? -6
      : isActive
        ? -2
        : 0;
  const cyanOffset = prefersReducedMotion
    ? 0
    : aberrationSpike
      ? 6
      : isActive
        ? 2
        : 0;
  const fringeOpacity = prefersReducedMotion
    ? 0
    : aberrationSpike
      ? 0.42
      : isActive
        ? 0.16
        : 0;

  if (hasError) {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--surface)] ${className}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(237,237,237,0.06)_0%,transparent_70%)]" />
        <span className="hud-mono text-[var(--text-2)]">{title}</span>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[var(--surface)] ${className}`}>
      <motion.div
        className="relative h-full w-full"
        animate={{ scale: isHovered && isActive && !prefersReducedMotion ? 1.03 : 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Base grayscale image */}
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover grayscale contrast-[1.06] brightness-[0.94] select-none"
        />

        {/* Red chromatic aberration fringe */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
            animate={{
              x: redOffset,
              opacity: fringeOpacity,
            }}
            transition={{
              duration: aberrationSpike ? 0.18 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              src={src}
              alt=""
              referrerPolicy="no-referrer"
              draggable={false}
              className="h-full w-full object-cover grayscale opacity-100"
              style={{
                filter: 'grayscale(100%) sepia(100%) hue-rotate(-50deg) saturate(420%) contrast(1.1)',
              }}
            />
          </motion.div>
        )}

        {/* Cyan chromatic aberration fringe */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
            animate={{
              x: cyanOffset,
              opacity: fringeOpacity,
            }}
            transition={{
              duration: aberrationSpike ? 0.18 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              src={src}
              alt=""
              referrerPolicy="no-referrer"
              draggable={false}
              className="h-full w-full object-cover grayscale opacity-100"
              style={{
                filter: 'grayscale(100%) sepia(100%) hue-rotate(135deg) saturate(420%) contrast(1.1)',
              }}
            />
          </motion.div>
        )}

        {/* Subtle inner border vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border border-white/[0.06]"
        />
      </motion.div>
    </div>
  );
}
