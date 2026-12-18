"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import files from "@/content/gallery-files.json";
import styles from "./home-features.module.css";

const tiles = Array.from({ length: 8 }, (_, i) => files.filter((_, j) => j % 8 === i));
const rooms: Record<string, string> = {
  diningHall: "Hotel interiors", rooms: "Guest rooms", kitchen: "Kitchen",
  outdoorExterior: "Hotel exterior", reception: "Reception",
};

function Tile({ photos, id }: { photos: string[]; id: number }) {
  const [frame, setFrame] = useState(0);
  const ripple = useRef<SVGAnimateElement>(null);
  const next = useRef<HTMLImageElement>(null);
  async function advance() {
    const image = next.current;
    if (!image) return;
    try {
      await image.decode();
    } catch {
      return;
    }
    if (next.current !== image) return;
    setFrame(i => (i + 1) % photos.length);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) ripple.current?.beginElement?.();
  }
  const label = rooms[photos[frame].split("/")[0]];
  return (
    <button type="button" className={styles.tile}
      aria-label={`${label}, photo ${frame + 1} of ${photos.length}. Show next photo`}
      onPointerEnter={e => { if (e.pointerType === "mouse") advance(); }}
      onClick={advance}>
      <svg width="0" height="0" aria-hidden="true">
        <filter id={`wave-${id}`} x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.035" numOctaves="2" result="wave" />
          <feDisplacementMap in="SourceGraphic" in2="wave" scale="0" xChannelSelector="R" yChannelSelector="G">
            <animate ref={ripple} attributeName="scale" begin="indefinite" values="0;85;30;0" dur=".85s" />
          </feDisplacementMap>
        </filter>
      </svg>
      <span style={{ filter: `url(#wave-${id})` }}>
        {[photos[(frame + 1) % photos.length], photos[(frame + photos.length - 1) % photos.length], photos[frame]].map((src, index) => (
          <Image ref={index === 0 ? next : undefined} key={src} src={`/assets/images/${src}`} alt="" fill sizes="(max-width: 700px) 48vw, 24vw" />
        ))}
      </span>
      <strong>{label}</strong>
    </button>
  );
}

export function HotelGallery() {
  return (
    <section className={styles.gallery} aria-labelledby="photo-preview-title">
      <div className="site-container">
        <div className={styles.title}>
          <h2 className="section-title" id="photo-preview-title">Gallery</h2>
          <p>Hover or tap a photo to see more.</p>
        </div>
        <div className={styles.grid}>
          {tiles.map((photos, i) => <Tile key={i} id={i} photos={photos} />)}
        </div>
      </div>
    </section>
  );
}

function useRotation(count: number, delay: number) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      if (!document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches)
        setIndex(i => (i + 1) % count);
    }, delay);
    return () => clearInterval(timer);
  }, [count, delay, paused]);
  function choose(i: number) {
    setPaused(true);
    setIndex((i + count) % count);
  }
  const controls = (
    <div className={styles.controls}>
      <button onClick={() => choose(index - 1)} aria-label="Previous slide">←</button>
      <button onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
      <button onClick={() => choose(index + 1)} aria-label="Next slide">→</button>
    </div>
  );
  return { index, controls, choose };
}

const samples = [
  ["AM", "Aditi M.", "We stayed in a flat with our parents. Having breakfast together in our own kitchen was my favourite part."],
  ["RK", "Rohan K.", "We arrived after a long drive. It felt so good to put our bags down and settle into a quiet room."],
  ["NS", "Nisha S.", "I wanted to see Punaura Dham before heading home. The reception team helped me plan my morning."],
];

export function GuestStories() {
  const { index, controls } = useRotation(samples.length, 6500);
  const [initials, name, quote] = samples[index];
  return (
    <section className={styles.reviews} aria-labelledby="home-reviews-title">
      <div className={`site-container ${styles.split}`}>
        <div>
          <h2 className="section-title" id="home-reviews-title">Guest <em>Reviews</em></h2>
          <p>Sample reviews · Fictional guests</p>
          {controls}
        </div>
        <figure key={name} className={styles.quote}>
          <blockquote>“{quote}”</blockquote>
          <figcaption><b>{initials}</b>{name}</figcaption>
        </figure>
      </div>
    </section>
  );
}

const places = [
  ["Punaura Dham", "Sitamarhi, Bihar", "Punaura_Dham", "Nepalopedia4u", "Punaura_Sitamarhi.jpg", "CC0", "publicdomain/zero/1.0"],
  ["Janaki Mandir", "Janakpur, Nepal", "Janaki_Mandir", "Abhishek Dutta", "Janki_Mandir_alt_version.jpg", "CC BY 3.0", "licenses/by/3.0"],
  ["Darbhanga", "Bihar", "Darbhanga", "Imjha1", "Darbhanga_1.jpg", "CC BY-SA 4.0", "licenses/by-sa/4.0"],
  ["Golghar", "Patna, Bihar", "Golghar", "Poet artist Himanshu Manne", "Golghar_४.jpg", "CC BY-SA 4.0", "licenses/by-sa/4.0"],
];

export function Destinations() {
  const { index, controls, choose } = useRotation(places.length, 8000);
  const [, , , author, file, license, path] = places[index];
  return (
    <section className={styles.places} aria-labelledby="about-title">
      <div className={`site-container ${styles.split}`}>
        <div>
          <h2 className="section-title" id="about-title">A welcome in <em>Sitamarhi.</em></h2>
          <div className={styles.options}>
            {places.map(([name, area], i) => (
              <button key={name} aria-pressed={i === index} onClick={() => choose(i)}>
                {name}<span>{area}</span>
              </button>
            ))}
          </div>
          {controls}
        </div>
        <figure>
          <div className={styles.arch}>
            {places.map(([name, , src], i) => (
              <Image key={name} src={`/assets/places/${src}.webp`} fill sizes="(max-width: 700px) 90vw, 48vw"
                alt={name} aria-hidden={i !== index} />
            ))}
          </div>
          <figcaption>
            <a href={`https://commons.wikimedia.org/wiki/File:${file}`}>{author}</a> · {" "}
            <a href={`https://creativecommons.org/${path}/`}>{license}</a> · Resized
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
