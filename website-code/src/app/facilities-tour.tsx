"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LoadingLink } from "@/components/loading-link";
import { SiteIcon } from "@/components/site-icon";
import { homepagePhotos, propertyPhotos } from "@/content/property-photos";
import { sitePages } from "@/content/site";
import styles from "./facilities-tour.module.css";

// Illustrative photos from Pexels, IDs 2474661 and 265947 and 244206, under the Pexels license.
const facilities = [
  { name: "Restaurant", line: "Enjoy a meal together.", src: "/assets/images/illustrations/dish.jpg", example: true },
  { name: "Separate Kitchen", line: "Cook your own favourite dishes.", src: propertyPhotos.kitchen.src },
  { name: "Meeting Space", line: "Bring your team together.", src: "/assets/images/diningHall/DiningHall_05.webp" },
  { name: "Banquet Hall", line: "Celebrate with friends and family.", src: "/assets/images/illustrations/hall.jpg", example: true },
  { name: "Reception", line: "Get help throughout your stay.", src: homepagePhotos.reception.src },
  { name: "Sightseeing & Local Tour Assistance", line: "Ask us to help plan your day out.", src: "/assets/images/illustrations/car.jpg", example: true },
];

export function FacilitiesTour() {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = section.current!;
    const stage = panel.current!;
    let frame = 0;
    function update() {
      frame = 0;
      const rect = track.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const top = parseFloat(getComputedStyle(stage).top);
      const range = Math.max(1, rect.height - stage.offsetHeight);
      const progress = Math.min(1, Math.max(0, (top - rect.top) / range));
      const position = progress * (facilities.length - 1);
      stage.style.setProperty("--position", String(position));
      setActive(Math.round(position));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function select(index: number) {
    const stage = panel.current!;
    const rect = section.current!.getBoundingClientRect();
    const distance = (rect.height - stage.offsetHeight) * index / (facilities.length - 1);
    window.scrollBy({
      top: rect.top - parseFloat(getComputedStyle(stage).top) + distance,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section ref={section} className={styles.track} aria-labelledby="facilities-title">
      <div ref={panel} className={styles.panel}>
        {facilities.map(({ name, src }, index) => (
          <Image key={name} src={src} alt="" fill sizes="100vw"
            className={styles.photo} data-active={index === active} />
        ))}
        <div className={`site-container ${styles.content}`}>
          <div className={styles.heading}>
            <h2 id="facilities-title">Facilities <em>&amp; amenities.</em></h2>
            <LoadingLink className={styles.link} href={sitePages.facilities.href}>
              View facilities <SiteIcon name="arrow" />
            </LoadingLink>
          </div>
          <div className={styles.window}>
            <div className={styles.list}>
              {facilities.map(({ name, line }, index) => (
                <button type="button" key={name} aria-pressed={active === index}
                  onClick={() => select(index)}
                  onFocus={e => { if (e.target.matches(":focus-visible")) select(index); }}>
                  {name}<span>{line}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        {facilities[active].example && <small className={styles.note}>Illustrative photo</small>}
      </div>
    </section>
  );
}
