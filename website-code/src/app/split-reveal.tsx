"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./split-reveal.module.css";

export function SplitReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const inside = useRef<HTMLDivElement>(null);
  const enter = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const wrapper = root.current!;
    const panel = stage.current!;
    const hero = inside.current!;
    const button = enter.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let last = -1;
    const ease = (value: number) => {
      const t = Math.max(0, Math.min(value, 1));
      return t * t * (3 - 2 * t);
    };
    function draw() {
      frame = 0;
      const distance = wrapper.offsetHeight - panel.offsetHeight;
      const top = parseFloat(getComputedStyle(panel).top) || 0;
      const progress = motion.matches && distance > 0
        ? Math.max(0, Math.min(1, (top - wrapper.getBoundingClientRect().top) / distance)) : 1;
      if (last === progress) return;
      last = progress;
      const angle = ease(progress / .78) * 91;
      // Measure the visible opening using the 50vw doors and 135vw perspective.
      const radians = angle * Math.PI / 180;
      const opening = 1 - Math.cos(radians) / (1 + (50 / 135) * Math.sin(radians));
      panel.style.setProperty("--swing", angle + "deg");
      panel.style.setProperty("--rise", String(ease((opening - .6) / .4)));
      panel.style.setProperty("--hint", String(1 - ease(progress / .18)));
      hero.inert = progress < .78;
      button.inert = progress >= .18;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  function open() {
    const wrapper = root.current!;
    const panel = stage.current!;
    window.scrollBy({
      top: wrapper.getBoundingClientRect().top - parseFloat(getComputedStyle(panel).top)
        + wrapper.offsetHeight - panel.offsetHeight + 1,
      behavior: "smooth",
    });
  }

  return (
    <div ref={root} className={styles.reveal}>
      <div ref={stage} className={styles.stage}>
        <div ref={inside} className={styles.inside}>{children}</div>
        <div className={styles.doors} aria-hidden="true">
          <div className={styles.left} />
          <div className={styles.right} />
        </div>
        <button ref={enter} className={styles.enter} onClick={open} type="button">
          Step inside
          <span aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 4v16m-7-7 7 7 7-7" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}
