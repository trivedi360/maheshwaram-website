"use client";

import { flushSync } from "react-dom";
import { Fragment, useEffect, useRef, useState } from "react";
import { PhotoDialog } from "@/components/gallery-viewer";
import { PropertyPhoto } from "@/components/property-photo";
import { StayTimes } from "@/components/stay-times";
import { stays } from "@/content/stays";
import { hotel } from "@/content/site";
import { Arrival } from "../arrival";
import styles from "./stay.module.css";

function StayGallery({ option }: { option: typeof stays[number] }) {
  const { photos, title } = option;
  const [order, setOrder] = useState(() => photos.map((_, index) => index));
  const [viewing, setViewing] = useState(false);

  const gallery = useRef<HTMLDivElement>(null);

  function focusPhoto(index: number) {
    if (!gallery.current) return;
    const tiles = Array.from(gallery.current.querySelectorAll("button"));
    // Capture live positions before cancelling so rapid clicks change course.
    const before = tiles.map(tile => tile.getBoundingClientRect());
    tiles.forEach(tile => tile.getAnimations().forEach(animation => animation.cancel()));
    flushSync(() => setOrder(previous => [index, ...previous.filter(id => id !== index)]));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const after = tiles.map(tile => tile.getBoundingClientRect());
    tiles.forEach((tile, id) => {
      const from = before[id], to = after[id];
      const x = from.left - to.left, y = from.top - to.top;
      if (!x && !y && from.width === to.width) return;
      const slot = Number(tile.dataset.slot);
      tile.animate([
        { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width}, ${from.height / to.height})` },
        { transform: "none" },
      ], {
        duration: 720, delay: slot * 28, fill: "backwards",
        easing: "cubic-bezier(.22,.78,.21,1)",
      });
    });
  }

  return (
    <div role="group" aria-label={`${title} photos`}>
      <div ref={gallery} className={styles.gallery}>
        {photos.map((photo, index) => {
          const slot = order.indexOf(index);
          const focused = slot === 0;
          return (
            <button key={photo.src} type="button" className={styles.tile}
              data-slot={slot} style={{ order: slot }}
              aria-label={focused ? `Enlarge ${title} photo` : `Show photo ${index + 1}: ${photo.alt}`}
              aria-haspopup={focused ? "dialog" : undefined}
              onClick={() => focused ? setViewing(true) : focusPhoto(index)}>
              <PropertyPhoto photo={photo} className={styles.tileImage}
                sizes={focused ? "(max-width: 900px) 92vw, (min-width: 1600px) 68rem, 65vw" : "(max-width: 900px) 30vw, 18vw"}
                priority={option.id === "flats" && index === 0} />
              {focused && <span className={styles.enlarge} aria-hidden="true">↗</span>}
            </button>
          );
        })}
      </div>
      {viewing && (
        <PhotoDialog photos={photos} initialIndex={order[0]} title={title}
          onDismiss={() => setViewing(false)} />
      )}
    </div>
  );
}

export function StayCollection() {
  const [stay, setStay] = useState(stays[0].title);
  const planner = useRef<HTMLDivElement>(null);

  const stack = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = stack.current!;
    const sheets = Array.from(root.querySelectorAll<HTMLElement>("section"));
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const previous = new Map<HTMLElement, number>();

    function draw() {
      frame = 0;
      if (!motion.matches) return;
      const tops = sheets.map(sheet => sheet.getBoundingClientRect().top);
      const height = window.innerHeight;
      sheets.slice(0, -1).forEach((sheet, index) => {
        const covered = Math.max(0, Math.min(1, (height - tops[index + 1]) / height));
        if (previous.get(sheet) === covered) return;
        previous.set(sheet, covered);
        sheet.style.setProperty("--covered", String(covered * covered * (3 - 2 * covered)));
      });
    }
    function schedule() {
      if (!frame && motion.matches) frame = requestAnimationFrame(draw);
    }
    function measure() {
      // A tall sheet must reveal its last line before it sticks.
      const heights = sheets.map(sheet => sheet.offsetHeight);
      sheets.forEach((sheet, index) => {
        sheet.style.setProperty("--pin", (window.innerHeight - heights[index]) + "px");
      });
      schedule();
    }
    const observer = new ResizeObserver(measure);
    sheets.forEach(sheet => observer.observe(sheet));
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", measure);
    };
  }, []);

  function choose(title: string) {
    setStay(title);
    planner.current?.querySelector<HTMLButtonElement>("[data-checkin]")?.focus({preventScroll:true});
    planner.current?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <div className={styles.page}>
      <div ref={planner}>
        <Arrival stay={stay} onSelectStay={setStay} />
      </div>
      <div className="site-container">
        <header className={styles.header}>
          <div>
            <p className="eyebrow">{hotel.location}</p>
            <h1>Rooms <em>&amp; flats</em></h1>
          </div>
          <StayTimes />
        </header>
      </div>
      <div ref={stack} className={styles.grid}>
          {stays.map(option => (
            <Fragment key={option.id}>
            <div id={option.id} aria-hidden="true" />
            <section className={styles.sheet}
              aria-labelledby={`${option.id}-title`}>
              <div className={styles.card}>
                <StayGallery option={option} />
                <div className={styles.details}>
                  <h2 id={`${option.id}-title`}>{option.title}</h2>
                  <p>{option.description}</p>
                  {option.features.length > 0 && (
                    <ul className={styles.features}>
                      {option.features.map(feature => <li key={feature}>{feature}</li>)}
                    </ul>
                  )}
                  <button type="button" className="button-primary" aria-label={`Book now: ${option.title}`}
                    onClick={() => choose(option.title)}>Book now <span aria-hidden="true">↗</span></button>
                </div>
              </div>
            </section>
            </Fragment>
          ))}
        </div>
      <div className="site-container">
        <p className={styles.note}>Send your dates on WhatsApp to check rates and availability.</p>
      </div>
    </div>
  );
}
