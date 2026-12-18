import { motion, useReducedMotion } from 'framer-motion';
import type { ProcessStep } from '@/src/data/process';

interface ProcessIllustrationProps {
  type: ProcessStep['id'];
  active: boolean;
  className?: string;
}

const STROKE_BASE = '#555555';
const STROKE_BRIGHT = '#EDEDED';
const STROKE_MID = '#8A8A8A';

export function ProcessIllustration({
  type,
  active,
  className = '',
}: ProcessIllustrationProps) {
  const reduced = useReducedMotion();
  const drawTransition = {
    duration: reduced ? 0 : 0.85,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  if (type === 'discover') {
    const groups = [
      {
        box: { x: 44, y: 40, w: 112, h: 120 },
        nodes: [
          { x: 64, y: 66, kind: 'rect' as const, dx: -26, dy: -18 },
          { x: 108, y: 62, kind: 'dot' as const, dx: -14, dy: 24 },
          { x: 74, y: 112, kind: 'rect' as const, dx: 22, dy: 16 },
          { x: 118, y: 118, kind: 'dot' as const, dx: -18, dy: -12 },
        ],
      },
      {
        box: { x: 184, y: 32, w: 112, h: 136 },
        nodes: [
          { x: 204, y: 58, kind: 'rect' as const, dx: 18, dy: -22 },
          { x: 248, y: 74, kind: 'rect' as const, dx: -22, dy: 10 },
          { x: 212, y: 118, kind: 'dot' as const, dx: 26, dy: 20 },
          { x: 256, y: 128, kind: 'rect' as const, dx: -16, dy: -18 },
        ],
      },
      {
        box: { x: 324, y: 48, w: 112, h: 104 },
        nodes: [
          { x: 344, y: 74, kind: 'dot' as const, dx: 20, dy: -16 },
          { x: 386, y: 68, kind: 'rect' as const, dx: -14, dy: 18 },
          { x: 364, y: 114, kind: 'rect' as const, dx: 24, dy: 14 },
        ],
      },
    ];

    return (
      <svg
        viewBox="0 0 480 200"
        fill="none"
        aria-hidden="true"
        className={`h-full w-full ${className}`}
      >
        {groups.map((g, gi) => (
          <g key={gi}>
            <motion.rect
              x={g.box.x}
              y={g.box.y}
              width={g.box.w}
              height={g.box.h}
              stroke={active ? STROKE_MID : STROKE_BASE}
              strokeWidth="1"
              strokeDasharray="3 4"
              initial={reduced ? { opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
              animate={
                active || reduced
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0.3, opacity: 0.35 }
              }
              transition={{ ...drawTransition, delay: reduced ? 0 : gi * 0.1 }}
            />
            {g.nodes.map((n, ni) => (
              <motion.g
                key={ni}
                initial={reduced ? { x: 0, y: 0 } : { x: n.dx, y: n.dy }}
                animate={active || reduced ? { x: 0, y: 0 } : { x: n.dx, y: n.dy }}
                transition={{
                  duration: reduced ? 0 : 0.75,
                  delay: reduced ? 0 : 0.08 + gi * 0.08 + ni * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {n.kind === 'rect' ? (
                  <rect
                    x={n.x}
                    y={n.y}
                    width="22"
                    height="18"
                    stroke={active ? STROKE_BRIGHT : STROKE_BASE}
                    strokeWidth="1"
                  />
                ) : (
                  <circle
                    cx={n.x + 8}
                    cy={n.y + 6}
                    r="3.5"
                    fill={active ? STROKE_MID : STROKE_BASE}
                  />
                )}
              </motion.g>
            ))}
          </g>
        ))}
      </svg>
    );
  }

  if (type === 'define') {
    const lines = [
      'M 54 34 L 220 76 L 352 100',
      'M 54 58 L 220 84 L 352 100',
      'M 54 82 L 220 93 L 352 100',
      'M 54 118 L 220 107 L 352 100',
      'M 54 142 L 220 116 L 352 100',
      'M 54 166 L 220 124 L 352 100',
    ];

    return (
      <svg
        viewBox="0 0 480 200"
        fill="none"
        aria-hidden="true"
        className={`h-full w-full ${className}`}
      >
        {lines.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke={i === 2 || i === 3 ? (active ? STROKE_BRIGHT : STROKE_BASE) : STROKE_BASE}
            strokeWidth="1"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: active || reduced ? 1 : 0.25 }}
            transition={{
              ...drawTransition,
              delay: reduced ? 0 : i * 0.06,
            }}
          />
        ))}

        {/* Target crosshairs */}
        <motion.line
          x1="352"
          y1="42"
          x2="352"
          y2="158"
          stroke={STROKE_BASE}
          strokeWidth="1"
          strokeDasharray="2 4"
          initial={{ opacity: reduced ? 1 : 0 }}
          animate={{ opacity: active || reduced ? 0.7 : 0.2 }}
          transition={drawTransition}
        />
        <motion.line
          x1="294"
          y1="100"
          x2="430"
          y2="100"
          stroke={STROKE_BASE}
          strokeWidth="1"
          strokeDasharray="2 4"
          initial={{ opacity: reduced ? 1 : 0 }}
          animate={{ opacity: active || reduced ? 0.7 : 0.2 }}
          transition={drawTransition}
        />

        {/* Concentric target circles */}
        <motion.circle
          cx="352"
          cy="100"
          r="34"
          stroke={STROKE_BASE}
          strokeWidth="1"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: active || reduced ? 1 : 0.2 }}
          transition={{ ...drawTransition, delay: reduced ? 0 : 0.25 }}
        />
        <motion.circle
          cx="352"
          cy="100"
          r="18"
          stroke={active ? STROKE_MID : STROKE_BASE}
          strokeWidth="1"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: active || reduced ? 1 : 0.2 }}
          transition={{ ...drawTransition, delay: reduced ? 0 : 0.35 }}
        />
        <motion.circle
          cx="352"
          cy="100"
          r="4"
          fill={active ? STROKE_BRIGHT : STROKE_BASE}
          initial={reduced ? { scale: 1 } : { scale: 0 }}
          animate={{ scale: active || reduced ? 1 : 0.5 }}
          transition={{ duration: 0.4, delay: reduced ? 0 : 0.45 }}
        />
      </svg>
    );
  }

  if (type === 'design') {
    const pieces = [
      { id: 'header', x: 76, y: 28, w: 328, h: 20, dx: -14, dy: -12, stroke: STROKE_MID },
      { id: 'image', x: 76, y: 60, w: 164, h: 112, dx: -18, dy: 12, stroke: STROKE_BRIGHT },
      { id: 'title', x: 256, y: 64, w: 120, h: 14, dx: 18, dy: -10, stroke: STROKE_BRIGHT },
      { id: 'line1', x: 256, y: 92, w: 148, h: 0, dx: 24, dy: -4, stroke: STROKE_MID },
      { id: 'line2', x: 256, y: 108, w: 132, h: 0, dx: 20, dy: 4, stroke: STROKE_BASE },
      { id: 'line3', x: 256, y: 124, w: 104, h: 0, dx: 14, dy: 10, stroke: STROKE_BASE },
      { id: 'btn', x: 256, y: 148, w: 84, h: 24, dx: 16, dy: 14, stroke: STROKE_BRIGHT },
    ];

    return (
      <svg
        viewBox="0 0 480 200"
        fill="none"
        aria-hidden="true"
        className={`h-full w-full ${className}`}
      >
        {/* Outer guide frame */}
        <rect
          x="60"
          y="16"
          width="360"
          height="168"
          stroke={STROKE_BASE}
          strokeWidth="1"
          strokeDasharray="2 4"
          opacity="0.5"
        />

        {pieces.map((p, idx) => (
          <motion.g
            key={p.id}
            initial={reduced ? { x: 0, y: 0 } : { x: p.dx, y: p.dy }}
            animate={active || reduced ? { x: 0, y: 0 } : { x: p.dx, y: p.dy }}
            transition={{
              duration: reduced ? 0 : 0.72,
              delay: reduced ? 0 : idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {p.h === 0 ? (
              <line
                x1={p.x}
                y1={p.y}
                x2={p.x + p.w}
                y2={p.y}
                stroke={active ? p.stroke : STROKE_BASE}
                strokeWidth="1"
              />
            ) : (
              <rect
                x={p.x}
                y={p.y}
                width={p.w}
                height={p.h}
                stroke={active ? p.stroke : STROKE_BASE}
                strokeWidth="1"
              />
            )}
          </motion.g>
        ))}

        {/* Diagonal crosshair inside image wireframe */}
        <motion.path
          d="M 76 60 L 240 172 M 240 60 L 76 172"
          stroke={STROKE_BASE}
          strokeWidth="1"
          opacity={active ? 0.55 : 0.2}
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: active || reduced ? 1 : 0.2 }}
          transition={{ ...drawTransition, delay: reduced ? 0 : 0.3 }}
        />
      </svg>
    );
  }

  // VALIDATE: upward trend line chart with 3 pulsing data points
  const chartPoints = [
    { x: 128, y: 132 },
    { x: 264, y: 92 },
    { x: 396, y: 48 },
  ];

  return (
    <svg
      viewBox="0 0 480 200"
      fill="none"
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    >
      {/* Horizontal grid rules */}
      {[48, 86, 124, 162].map((y) => (
        <line
          key={y}
          x1="48"
          y1={y}
          x2="432"
          y2={y}
          stroke={STROKE_BASE}
          strokeWidth="1"
          opacity={y === 162 ? 0.75 : 0.32}
        />
      ))}

      {/* Vertical axis */}
      <line x1="48" y1="30" x2="48" y2="162" stroke={STROKE_BASE} strokeWidth="1" opacity="0.75" />

      {/* Trend line */}
      <motion.path
        d="M 52 154 L 128 132 L 194 138 L 264 92 L 332 102 L 396 48 L 430 40"
        stroke={active ? STROKE_BRIGHT : STROKE_BASE}
        strokeWidth="1.25"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: active || reduced ? 1 : 0.25 }}
        transition={drawTransition}
      />

      {/* 3 highlighted pulsing data points */}
      {chartPoints.map((pt, idx) => (
        <g key={idx}>
          {!reduced && active && (
            <motion.circle
              cx={pt.x}
              cy={pt.y}
              r="11"
              stroke={STROKE_MID}
              strokeWidth="1"
              initial={{ scale: 0.7, opacity: 0.7 }}
              animate={{ scale: [0.7, 1.35, 0.7], opacity: [0.7, 0.1, 0.7] }}
              transition={{
                duration: 2.2,
                delay: idx * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
            />
          )}
          <motion.circle
            cx={pt.x}
            cy={pt.y}
            r="4"
            fill={active ? STROKE_BRIGHT : STROKE_BASE}
            initial={reduced ? { scale: 1 } : { scale: 0 }}
            animate={{ scale: active || reduced ? 1 : 0.5 }}
            transition={{ duration: 0.35, delay: reduced ? 0 : 0.2 + idx * 0.12 }}
          />
          <line
            x1={pt.x}
            y1={pt.y + 6}
            x2={pt.x}
            y2="162"
            stroke={STROKE_BASE}
            strokeWidth="1"
            strokeDasharray="2 3"
            opacity="0.45"
          />
        </g>
      ))}
    </svg>
  );
}
