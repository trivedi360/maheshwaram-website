"use client";

import { useEffect, useRef, useState } from "react";
import { homepagePhotos, propertyPhotos } from "@/content/property-photos";
import { PropertyPhoto } from "@/components/property-photo";
import styles from "./homepage.module.css";

const scenes = [
  { photo: propertyPhotos.hero, title: "Sitting area" },
  { photo: homepagePhotos.roomDetails[0], title: "Guest room" },
  { photo: propertyPhotos.kitchen, title: "Kitchen" },
];

export function HeroPhotos() {
  const frame = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const gallery = frame.current;
    if (!gallery) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(gallery);
    const timer = window.setInterval(() => {
      if (visible && !document.hidden && !reduced.matches && !gallery.closest("[inert]")) setActive(i => (i + 1) % scenes.length);
    }, 5500);
    return () => { observer.disconnect(); window.clearInterval(timer); };
  }, [paused]);

  return (
    <figure ref={frame} className={styles.heroVisual} aria-label="Hotel photographs">
      <div className={styles.stage}>
        {scenes.map(({ photo }, index) => (
          <div key={photo.src} className={styles.scene} aria-hidden={index !== active}>
            <PropertyPhoto
              photo={photo}
              className={styles.heroPhoto}
              sizes="(min-width: 90rem) 44rem, (min-width: 48rem) 49vw, 86vw"
              priority={index === 0}
            />
          </div>
        ))}
      </div>
      <figcaption>
        <span aria-live={paused ? "polite" : "off"} aria-atomic="true">
          <b>0{active + 1}</b> {scenes[active].title}
        </span>
        <div className={styles.selectors}>
          {scenes.map(({ title }, index) => (
            <button
              key={title}
              type="button"
              aria-label={`Show ${title.toLowerCase()}`}
              aria-pressed={index === active}
              onClick={() => { setPaused(true); setActive(index); }}
            />
          ))}
          <button type="button" className={styles.playback}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused(!paused)}>
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
              <path d={paused ? "M3 1L15 8 3 15Z" : "M3 2h3v12H3zM10 2h3v12h-3z"} />
            </svg>
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
