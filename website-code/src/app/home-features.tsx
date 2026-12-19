"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { AttractionCredit } from "@/components/attraction-credit";
import { LoadingLink } from "@/components/loading-link";
import { SiteIcon } from "@/components/site-icon";
import { attractions } from "@/content/attractions";
import files from "@/content/gallery-files.json";
import { sitePages } from "@/content/site";
import styles from "./home-features.module.css";

const tileCount = 12;
const tiles = Array.from({ length: tileCount }, (_, i) => files.filter((_, j) => j % tileCount === i));
const rooms: Record<string, string> = {
  diningHall: "Hotel interiors", rooms: "Guest rooms", kitchen: "Kitchen",
  outdoorExterior: "Hotel exterior", reception: "Reception",
};

function useAutoplay(section: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const target = section.current;
    if (!target) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(target);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
    };
  }, [section]);

  return { playing: visible && !paused && !reduced, paused, setPaused, reduced };
}

function Tile({ photos, id, playing }: { photos: string[]; id: number; playing: boolean }) {
  const [step, setStep] = useState(0);
  const frame = step % photos.length;
  const surface = useRef<HTMLSpanElement>(null);
  const ripple = useRef<SVGAnimateElement>(null);
  const next = useRef<HTMLImageElement>(null);
  const advance = useCallback(async (manual: boolean) => {
    const image = next.current;
    if (!image || document.hidden) return;
    try {
      await image.decode();
    } catch {
      return;
    }
    if (next.current !== image) return;
    setStep(i => i + 1);
    if (manual && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Only run the displacement filter during a guest's interaction.
      const filter = `url(#wave-${id})`;
      surface.current?.animate([{ filter }, { filter }], 850);
      ripple.current?.beginElement?.();
    }
  }, [id]);

  useEffect(() => {
    if (!playing) return;
    // Spread the transitions across the grid instead of sweeping down one column.
    const offset = ((id * 5) % tileCount) * (5000 / tileCount);
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      advance(false);
      interval = window.setInterval(() => advance(false), 5000);
    }, 5000 + offset);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [advance, playing, id]);

  const label = rooms[photos[frame].split("/")[0]];
  const upcoming = photos[(frame + 1) % photos.length];
  const previous = step > 0 ? photos[(step - 1) % photos.length] : null;
  return (
    <button type="button" className={styles.tile}
      aria-label={`${label}, photo ${frame + 1} of ${photos.length}. Show next photo`}
      onPointerEnter={e => { if (e.pointerType === "mouse") advance(true); }}
      onClick={() => advance(true)}>
      <svg width="0" height="0" aria-hidden="true">
        <filter id={`wave-${id}`} x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.035" numOctaves="2" result="wave" />
          <feDisplacementMap in="SourceGraphic" in2="wave" scale="0" xChannelSelector="R" yChannelSelector="G">
            <animate ref={ripple} attributeName="scale" begin="indefinite" values="0;85;30;0" dur=".85s" />
          </feDisplacementMap>
        </filter>
      </svg>
      <span ref={surface}>
        {[upcoming, previous, photos[frame]].map(src => src && (
          <Image ref={src === upcoming ? next : undefined} key={src} src={`/assets/images/${src}`}
            fetchPriority={src === upcoming ? "low" : "auto"} alt="" fill sizes="(max-width: 760px) 48vw, 24vw" />
        ))}
      </span>
      <strong>{label}</strong>
    </button>
  );
}

export function HotelGallery() {
  const section = useRef<HTMLElement>(null);
  const { playing, paused, setPaused, reduced } = useAutoplay(section);
  return (
    <section ref={section} className={styles.gallery} aria-labelledby="photo-preview-title">
      <div className="site-container">
        <div className={styles.title}>
          <h2 className="section-title" id="photo-preview-title">Gallery</h2>
          <div className={styles.controls}>
            <p>Hover or tap a photo to see more.</p>
            {!reduced && <button onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>}
          </div>
        </div>
        <div className={styles.grid}>
          {tiles.map((photos, i) => <Tile key={i} id={i} photos={photos} playing={playing} />)}
        </div>
      </div>
    </section>
  );
}

function useRotation(count: number, delay: number) {
  const section = useRef<HTMLElement>(null);
  const { playing, paused, setPaused, reduced } = useAutoplay(section);
  const [slide, setSlide] = useState({ index: 0, previous: -1 });
  const move = useCallback((step: number) => {
    setSlide(({ index }) => ({ previous: index, index: (index + step + count) % count }));
  }, [count]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (!document.hidden) move(1);
    }, delay);
    return () => clearInterval(timer);
  }, [move, delay, playing]);

  function choose(step: number) {
    setPaused(true);
    move(step);
  }

  const controls = (
    <div className={styles.controls}>
      <button onClick={() => choose(-1)} aria-label="Previous slide">←</button>
      {!reduced && <button onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>}
      <button onClick={() => choose(1)} aria-label="Next slide">→</button>
    </div>
  );
  return { ...slide, section, controls };
}

const samples = [
  ["AM", "Aditi M.", "We stayed in a flat with our parents. Having breakfast together in our own kitchen was my favourite part."],
  ["RK", "Rohan K.", "We arrived after a long drive. It felt so good to put our bags down and settle into a quiet room."],
  ["NS", "Nisha S.", "I wanted to see Punaura Dham before heading home. The reception team helped me plan my morning."],
];

function BookPage({ page, active, turning }: { page: number; active: boolean; turning: boolean }) {
  const [initials, name, quote] = samples[page];
  return (
    <figure className={styles.quote} aria-hidden={!active} data-turning={turning}>
      <span className={styles.ornament} aria-hidden="true">“</span>
      <blockquote>{quote}</blockquote>
      <figcaption>
        <b>{initials}</b>{name}
        <span>{page + 1} / {samples.length}</span>
      </figcaption>
    </figure>
  );
}

export function GuestStories() {
  const { index, previous, section, controls } = useRotation(samples.length, 5000);
  return (
    <section ref={section} className={styles.reviews} aria-labelledby="home-reviews-title">
      <div className={`site-container ${styles.split}`}>
        <div>
          <h2 className="section-title" id="home-reviews-title">Guest <em>Reviews</em></h2>
          <p>Sample reviews · Fictional guests</p>
          {controls}
        </div>
        <div className={styles.book}>
          {samples.map(([initials], page) => (
            <BookPage key={initials} page={page} active={page === index} turning={page === previous} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Destinations() {
  const { index, section, controls } = useRotation(attractions.length, 8000);
  const place = attractions[index];
  return (
    <section ref={section} className={styles.places} aria-labelledby="about-title">
      <div className={`site-container ${styles.destination}`}>
        <h2 className="section-title" id="about-title">A welcome in <em>Sitamarhi.</em></h2>
        <div className={styles.details} key={place.image}>
          <p className="eyebrow">{place.location}</p>
          <h3>{place.name}</h3>
          <p>{place.description}</p>
        </div>
        <div className={styles.actions}>
          <LoadingLink className={styles.allPlaces} href={sitePages.attractions.href}>
            View all attractions <SiteIcon name="arrow" />
          </LoadingLink>
          {controls}
        </div>
        <figure>
          <LoadingLink className={styles.arch} href={sitePages.attractions.href} aria-label={`Explore ${place.name} and all attractions`}>
            {attractions.map(item => (
              <Image key={item.image} src={`/assets/places/${item.image}.webp`} fill sizes="(max-width: 760px) 90vw, 48vw"
                alt={item.alt} aria-hidden={item !== place} />
            ))}
          </LoadingLink>
          <AttractionCredit place={place} />
        </figure>
      </div>
    </section>
  );
}
