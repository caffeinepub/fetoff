import { useEffect, useRef, ReactNode } from 'react';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';

interface RevealProps {
  children: ReactNode;
  delay?: number;
}

export function Reveal({ children, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useRevealOnScroll(ref);

  return (
    <div
      ref={ref}
      className={`reveal-element ${isVisible ? 'revealed' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
