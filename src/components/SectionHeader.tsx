import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  label: string;
  meta?: string;
  className?: string;
}

export function SectionHeader({ index, label, meta, className = '' }: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`w-full ${className}`}>
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: prefersReducedMotion ? 0.25 : 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex items-baseline justify-between gap-4 pb-4"
      >
        <div className="hud-mono flex items-baseline gap-2 min-w-0">
          <span className="text-[var(--text-2)] shrink-0">[{index}]</span>
          <h2 className="hud-mono text-[var(--text)] truncate">{label}</h2>
        </div>
        {meta && (
          <span className="hud-mono text-[var(--text-2)] whitespace-nowrap shrink-0">
            {meta}
          </span>
        )}
      </motion.div>

      <div className="relative h-px w-full overflow-hidden">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { scaleX: 0 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: prefersReducedMotion ? 0.25 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: 'left center' }}
          className="h-px w-full bg-[var(--border)]"
        />
      </div>
    </div>
  );
}
