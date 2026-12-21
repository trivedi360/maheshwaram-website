"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LoadingLink } from "@/components/loading-link";
import { SiteIcon } from "@/components/site-icon";
import type { facilityStops, place } from "@/content/facilities";
import { sitePages } from "@/content/site";
import styles from "./facilities-tour.module.css";

// Each stop sits on the same coordinate system as its label. Vary these
// horizontal offsets to change the bends without moving the labels vertically.
const bends = [46, 58, 25, 76, 28, 54];
const hold = .28;

type TourProps = {
  facilities: typeof facilityStops;
  credit: Pick<typeof place, "file" | "author" | "license" | "licensePath">;
};

export function FacilitiesTour({ facilities, credit }: TourProps) {
  const stops = facilities.map((_, i) => bends[i % bends.length]);
  const last = stops.length - 1;
  const target = (i: number) => (i + hold / 2) / (last + hold);
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const route = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = section.current!;
    const stage = panel.current!;
    const segments = Array.from(route.current!.querySelectorAll<SVGPathElement>("path[data-fill]"));
    const dot = route.current!.querySelector("circle")!;
    const lengths = segments.map(path => path.getTotalLength());
    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 34.01rem)");
    let frame = 0;
    let position = -1;
    let goal = 0;
    let previousTime = 0;
    let measure = true;

    function update(time: number) {
      frame = 0;
      if (!motion.matches) { position = -1; return; }
      if (measure) {
        measure = false;
        const rect = track.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          position = -1;
          return;
        }
        const range = Math.max(1, rect.height - stage.offsetHeight);
        const progress = (parseFloat(getComputedStyle(stage).top) - rect.top) / range;
        goal = Math.min(1, Math.max(0, progress)) * (last + hold);
      }
      // Smooth wheel and touch deltas equally at different display refresh rates.
      const elapsed = Math.min(40, time - previousTime);
      previousTime = time;
      if (position < 0 || Math.abs(goal - position) < .001) position = goal;
      else position += (goal - position) * (1 - Math.exp(-elapsed / 90));

      const index = Math.min(last, Math.floor(position));
      const t = Math.max(0, position - index - hold) / (1 - hold);
      const fraction = t * t * (3 - 2 * t);
      segments.forEach((segment, i) => {
        const amount = i < index ? 1 : i === index ? fraction : 0;
        segment.style.opacity = amount > 0 ? "1" : "0";
        segment.style.strokeDashoffset = String(1 - amount);
      });
      const current = Math.min(index, last - 1);
      const point = segments[current].getPointAtLength(lengths[current] * (index === last ? 1 : fraction));
      dot.setAttribute("cx", String(point.x));
      dot.setAttribute("cy", String(point.y));
      setActive(Math.min(last, index + (fraction > .92 ? 1 : 0)));
      if (position !== goal) frame = requestAnimationFrame(update);
    }
    function schedule() {
      measure = true;
      if (!frame) frame = requestAnimationFrame(update);
    }
    motion.addEventListener("change", schedule);
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [last]);

  function select(index: number) {
    const stage = panel.current!;
    const rect = section.current!.getBoundingClientRect();
    if (section.current!.offsetHeight <= stage.offsetHeight) { setActive(index); return; }
    const distance = (rect.height - stage.offsetHeight) * target(index);
    window.scrollBy({
      top: rect.top - parseFloat(getComputedStyle(stage).top) + distance,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section ref={section} className={styles.track} style={{height: `calc(var(--stage) + ${(last + hold) * 50}svh)`}} aria-labelledby="facilities-title">
      <div ref={panel} className={styles.panel}>
        {facilities.map(({ name, src }, index) => (
          <Image key={name} src={src} alt="" fill sizes="100vw"
            className={styles.photo} data-active={index === active} />
        ))}
        <div className={`site-container ${styles.content}`}>
          <div className={styles.heading}>
            <h2 id="facilities-title">Facilities <em>&amp; amenities.</em></h2>
            <LoadingLink className={styles.link} href={`${sitePages.facilities.href}#${facilities[active].id}`}>
              View facilities <SiteIcon name="arrow" />
            </LoadingLink>
          </div>
          <div className={styles.window} style={{ "--count": facilities.length } as React.CSSProperties}>
            <svg ref={route} className={styles.road} aria-hidden="true"
              viewBox={`0 0 100 ${last * 100}`} preserveAspectRatio="none">
              {stops.slice(1).map((x,i) => {
                const y = i * 100;
                const bulge = i % 2 ? 32 : -32;
                const d = `M${stops[i]} ${y} C${stops[i]+bulge} ${y+38} ${x+bulge} ${y+62} ${x} ${y+100}`;
                return <g key={i}>
                  <path d={d} />
                  <path d={d} data-fill="" pathLength="1" />
                </g>;
              })}
              <circle cx={stops[0]} cy="0" r="5"/>
            </svg>
            <div className={styles.list}>
              {facilities.map(({ name, line }, index) => (
                <button type="button" key={name} style={{ "--stop": stops[index] / 100 } as React.CSSProperties} aria-pressed={active === index}
                  onClick={() => select(index)}
                  >
                  {name}<span>{line}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        {facilities[active].id === "travel" && (
          <small className={styles.note}>
            <a href={`https://commons.wikimedia.org/wiki/File:${credit.file}`}>{credit.author}</a>
            {" · "}<a href={`https://creativecommons.org/${credit.licensePath}/`}>{credit.license}</a> · Resized
          </small>
        )}
        {facilities[active].example && <small className={styles.note}>Illustrative image</small>}
      </div>
    </section>
  );
}
