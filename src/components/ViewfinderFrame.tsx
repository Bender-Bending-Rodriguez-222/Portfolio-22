import type { ReactNode } from 'react';

interface ViewfinderFrameProps {
  children: ReactNode;
  topLeftLabel?: string;
  bottomRightLabel?: string;
  active?: boolean;
  className?: string;
}

export function ViewfinderFrame({
  children,
  topLeftLabel,
  bottomRightLabel,
  active = true,
  className = '',
}: ViewfinderFrameProps) {
  const bracketColor = active ? 'border-[var(--text-2)]' : 'border-[var(--border)]';
  const bracketOpacity = active ? 'opacity-100' : 'opacity-40';

  return (
    <div className={`relative ${className}`}>
      {/* Corner brackets */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2.5 -left-2.5 h-3.5 w-3.5 border-t border-l transition-opacity duration-500 ${bracketColor} ${bracketOpacity}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2.5 -right-2.5 h-3.5 w-3.5 border-t border-r transition-opacity duration-500 ${bracketColor} ${bracketOpacity}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-2.5 -left-2.5 h-3.5 w-3.5 border-b border-l transition-opacity duration-500 ${bracketColor} ${bracketOpacity}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-2.5 -right-2.5 h-3.5 w-3.5 border-b border-r transition-opacity duration-500 ${bracketColor} ${bracketOpacity}`}
      />

      {/* External role labels */}
      {topLeftLabel && (
        <span
          className={`hud-mono pointer-events-none absolute -top-8 left-0 text-[var(--text-2)] whitespace-nowrap transition-opacity duration-500 ${
            active ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {topLeftLabel}
        </span>
      )}

      {bottomRightLabel && (
        <span
          className={`hud-mono pointer-events-none absolute -bottom-8 right-0 text-[var(--text-2)] whitespace-nowrap transition-opacity duration-500 ${
            active ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {bottomRightLabel}
        </span>
      )}

      {children}
    </div>
  );
}
