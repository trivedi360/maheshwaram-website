"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./facilities.module.css";

export function Timeline({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const media = matchMedia("(prefers-reduced-motion: no-preference)");
    const steps = Array.from(el.querySelectorAll<HTMLElement>("section"));
    const triggers = steps.map(step => step.querySelector("h2") || step);
    const photos = Array.from(el.querySelectorAll<HTMLElement>("figure"));
    let frame = 0;
    const previous = new Map<HTMLElement, number>();
    let expanded = -1;
    const clamp = (value: number) => Math.min(1, Math.max(0, value));

    function draw() {
      frame = 0;
      if (!media.matches) return;
      const height = window.innerHeight;
      const mobile = window.innerWidth <= 760;
      // Centre the desktop wipe and keep it shorter than the smallest chapter.
      const duration = mobile ? Math.min(height * .34, 215) : Math.min(height * .44, 460);
      const end = mobile ? photos[0].getBoundingClientRect().bottom + 20 : (height - duration) / 2;
      const midpoint = end + duration / 2;
      const bounds = triggers.map((heading, index) =>
        (mobile || index === steps.length - 1 ? steps[index] : heading).getBoundingClientRect()
      );
      const last = bounds[bounds.length - 1];
      // Finish the reception reveal as the closing panel reaches the header.
      const progress = clamp((height * (mobile ? .58 : .44) - last.top) / (height * (mobile ? .52 : .38)));
      // The diagonal crosses the frame as each new chapter passes the midpoint.
      photos.forEach((photo, index) => {
        if (!index) return;
        const t = clamp((end + duration - bounds[index].top) / duration);
        const inert = t < .5 || (index < photos.length - 1 && bounds[index+1].top < midpoint);
        if (photo.inert !== inert) photo.inert = inert;
        if (previous.get(photo) === t) return;
        previous.set(photo, t);
        const progress = t * (.5 + t * (1.5 - t));
        const edge = 200 * progress;
        photo.style.clipPath = progress === 1 ? "none" :
          `polygon(0 0, ${edge}% 0, ${edge-100}% 100%, 0 100%)`;

      });
      if (photos[0].inert !== (bounds[1].top < midpoint)) photos[0].inert = bounds[1].top < midpoint;
      if (expanded === progress) return;
      expanded = progress;
      el.style.setProperty("--expand", String(progress * progress * (3 - 2 * progress)));
    }
    function schedule() {
      if (!frame && media.matches) frame = requestAnimationFrame(draw);
    }
    function configure() {
      previous.clear();
      el.classList.toggle(styles.animated, media.matches);
      if (!media.matches) photos.forEach(photo => {
        photo.style.removeProperty("clip-path");
        photo.inert = false;
      });
      draw();
    }
    configure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", configure);
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change", configure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <div ref={root} className={styles.timeline}>{children}</div>;
}
