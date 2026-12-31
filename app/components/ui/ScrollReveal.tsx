"use client";

import { useEffect, useRef, useState } from "react";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  duration?: number;
};

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  threshold = 1,
  duration,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`${isVisible ? "animate-reveal-up" : "opacity-0"} motion-reduce:animate-none! motion-reduce:opacity-100! ${className}`}
      style={
        isVisible
          ? {
              animationDelay: `${delay}s`,
              ...(duration ? { animationDuration: `${duration}s` } : {}),
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}
