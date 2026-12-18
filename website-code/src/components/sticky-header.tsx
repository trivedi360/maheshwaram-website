"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function StickyHeader({ children }: { children: ReactNode }) {
  const markerRef = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      setScrolled(entry.boundingClientRect.bottom <= 0);
    });

    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span className="header-scroll-marker" ref={markerRef} aria-hidden="true" />
      <header className="site-header" data-scrolled={scrolled ? "" : undefined}>
        {children}
      </header>
    </>
  );
}
