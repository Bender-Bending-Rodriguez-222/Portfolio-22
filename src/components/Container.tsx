import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Global site column container.
 * Keeps content centered at 1100px on large viewports with
 * 32px side padding on desktop/tablet and 20px on mobile.
 */
export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[1164px] px-5 md:px-8 ${className}`}>
      {children}
    </div>
  );
}
