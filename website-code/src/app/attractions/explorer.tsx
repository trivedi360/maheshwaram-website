"use client";

import { flushSync } from "react-dom";
import Image from "next/image";
import { useEffect, useEffectEvent, useId, useRef, useState } from "react";

import { SiteIcon } from "@/components/site-icon";
import { attractions } from "@/content/attractions";
import { destinations } from "@/content/destinations";
import photos from "@/content/place-photos.json";
import { hotel } from "@/content/site";
import styles from "./attractions.module.css";

const distances = ["Under 50 km", "50–199 km", "200–349 km", "350 km+"];


const originals: Record<string, string> = {
  punaura: "Punaura_Dham", janak: "Janaki_Mandir", golghar: "Golghar",
  kank: "Darbhanga", bird: "Darbhanga",
};
const regional: Record<string, string> = { hal: "sit", panth: "urbija", kapil: "art", ugna: "sabha" };
const captions: Record<string, string> = {
  hal: "In Sitamarhi · Janaki Mandir", panth: "In Sitamarhi · Urbija Kund",
  kapil: "Mithila art at Madhubani station", ugna: "In Madhubani · Saurath Sabha",
  kank: "Regional view of Darbhanga", bird: "Regional view of Darbhanga",
  art: "Madhubani railway station", mot: "Gandhi in Bihar, 1947",
  tiger: "Darua Bari lake near the reserve", ashram: "Triveni Dham, Nepal",
  fest: "Sitamarhi Mahotsav",
};

function Photo({ id, eager }: { id: string; eager: boolean }) {
  const original = attractions.find(item => item.image === originals[id]);
  const key = regional[id] || id;
  const photo = photos[key as keyof typeof photos];
  if (!original && !photo) return null;
  return (
    <>
      <span className={styles.photo} itemScope itemType="https://schema.org/ImageObject">
        <meta itemProp="creditText" content={`${(original || photo).author} · ${(original || photo).license} · Resized to WebP`} />
        <link itemProp="contentUrl" href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent((original || photo).file)}`} />
        {(original || photo.url) && <link itemProp="license" href={original ? `https://creativecommons.org/${original.licensePath}/` : photo.url} />}
        <Image src={`/assets/places/${original?.image || key}.webp`}
          draggable={false} alt={original?.alt || photo.file.replace(/\.[^.]+$/, "")} fill
          sizes="(max-width: 640px) 76vw, (max-width: 960px) 48vw, 34vw" loading={eager ? "eager" : "lazy"} />
      </span>
    </>
  );
}

type Place = (typeof destinations)[number];
const groups = distances.map((_, band) => destinations.filter(place => place.band === band));
const wrap = (index: number, count: number) => ((index % count) + count) % count;

// All five frames share one normalized mask. The corners move inward while
// the quadratic edge controls move outward, independent of the photo zoom.
function pillow(bow: number) {
  const a = .035 * bow, b = 1 - a, r = .045, edge = -.095 * bow;
  return `M${a+r} ${a} Q.5 ${edge} ${b-r} ${a} Q${b} ${a} ${b} ${a+r}
    Q${1-edge} .5 ${b} ${b-r} Q${b} ${b} ${b-r} ${b}
    Q.5 ${1-edge} ${a+r} ${b} Q${a} ${b} ${a} ${b-r}
    Q${edge} .5 ${a} ${a+r} Q${a} ${a} ${a+r} ${a}Z`;
}

function Slider({ places, band }: { places: Place[]; band: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const track = useRef<HTMLDivElement>(null);
  const mask = useRef<SVGPathElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [detail, setDetail] = useState(places[0]);
  const drag = useRef<{ x: number; step: number; id: number; moved: boolean; started: number } | null>(null);
  const frame = useRef(0);
  const busy = useRef(false);
  const suppress = useRef(false);
  const count = places.length;
  const current = wrap(index, count);
  const location = detail.area === "Nepal" ? "Nepal" : detail.area + ", Bihar";
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const centered = useRef(false);
  const restart = useRef(() => {});
  const held = useRef(false);
  function paint(offset: number, press: number, bow: number) {
    const node = track.current!;
    node.style.transform = `translate3d(${-offset * 100}%,0,0)`;
    node.style.setProperty("--shrink", String(1 - press * .055 - bow * .045));
    node.style.setProperty("--zoom", String(1 + .16 * bow + .05 * press));
    mask.current?.setAttribute("d", pillow(bow));
  }

  function settle(direction: number, from = 0, pressed = false, autoplay = false) {
    if (busy.current || drag.current) return;
    busy.current = true;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = autoplay ? 1400 : direction ? 680 : 320;
    let start: number | undefined;
    let frozen: number | undefined;
    function tick(now: number) {
      if (autoplay && !centered.current) {
        paint(0, 0, 0);
        busy.current = false;
        return;
      }
      start ??= now;
      if (held.current) {
        frozen ??= now;
        frame.current = requestAnimationFrame(tick);
        return;
      }
      if (frozen !== undefined) {
        start += now - frozen;
        frozen = undefined;
      }
      const t = reduced ? 1 : Math.min(1, (now - start) / duration);
      const ease = autoplay ? t * t * (3 - 2 * t) : 1 - Math.pow(1 - t, 4);
      if (t < 1) {
        const bow = Math.max(Math.min(1, Math.abs(from)*3) * (1-t), direction ? Math.sin(Math.PI * t ** .72) : 0);
        paint(from + (direction - from) * ease, pressed ? 1-ease : 0, bow);
        frame.current = requestAnimationFrame(tick);
      } else {
        const followFocus = track.current?.contains(document.activeElement);
        paint(0, 0, 0);
        flushSync(() => setIndex(value => value + direction));
        if (followFocus) {
          track.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus({ preventScroll: true });
        }
        busy.current = false;
      }
    }
    frame.current = requestAnimationFrame(tick);
  }

  const advance = useEffectEvent(() => {
    if (!centered.current || held.current || drag.current || busy.current || document.hidden ||
        document.querySelector("dialog[open]") || track.current?.matches(":has(:focus-visible)")) return;
    settle(1, 0, false, true);
  });

  useEffect(() => {
    const media = matchMedia("(min-width: 641px) and (prefers-reduced-motion: no-preference)");
    let timer: number | undefined;
    const reset = () => {
      window.clearInterval(timer);
      if (centered.current) timer = window.setInterval(() => advance(), 3500);
    };
    restart.current = reset;
    // Check the image strip itself, excluding the heading and space between rows.
    const update = () => {
      const bounds = track.current!.getBoundingClientRect();
      const middle = window.innerHeight / 2;
      const active = media.matches && !document.hidden && bounds.top < middle && middle < bounds.bottom;
      if (active === centered.current) return;
      centered.current = active;
      reset();
    };
    let pending = 0;
    const schedule = () => {
      if (!media.matches || pending) return;
      pending = requestAnimationFrame(() => { pending = 0; update(); });
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      centered.current = false;
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      window.clearInterval(timer);
    };
  }, []);

  function release(event: React.PointerEvent, cancelled = false) {
    held.current = false;
    restart.current();
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    drag.current = null;
    const delta = Math.max(-1, Math.min(1, (gesture.x - event.clientX) / gesture.step));
    suppress.current = gesture.moved || cancelled || event.timeStamp - gesture.started > 400;
    if (gesture.moved || cancelled) {
      settle(!cancelled && Math.abs(delta) > .14 ? Math.sign(delta) : 0, cancelled ? 0 : delta, true);
    } else {
      paint(0, 0, 0);
    }
  }

  return (
    <section className={styles.row} aria-labelledby={uid+"-title"} aria-roledescription="carousel"
      onKeyDown={event => {
        if (dialog.current?.open || drag.current) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          settle(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <div className="site-container">
        <div className={styles.heading}>
          <h2 id={uid+"-title"} className="section-title">{distances[band]}</h2>
          <span className={styles.counter}>{current + 1} / {count}</span>
        </div>
        <svg width="0" height="0" aria-hidden="true" style={{position:"absolute"}}>
          <defs><clipPath id={uid} clipPathUnits="objectBoundingBox"><path ref={mask} d={pillow(0)} /></clipPath></defs>
        </svg>
        <div className={styles.window} data-pair={count === 2}>
          <div ref={track} className={styles.track}>
            {[-2,-1,0,1,2].map(slot => {
              const place = places[wrap(index + slot, count)];
              const hidden = Math.abs(slot) > 1 || (count === 2 && slot === -1);
              return (
                <button key={index + slot} className={styles.slide} type="button"
                  style={{left: `${slot * 100}%`}}
                  aria-label={place.name} aria-hidden={hidden} tabIndex={slot === 0 ? 0 : -1}
                  onPointerDown={event => {
                    if (drag.current || !event.isPrimary || event.button !== 0) return;
                    suppress.current = false;
                    event.currentTarget.setPointerCapture(event.pointerId);
                    if (busy.current) {
                      held.current = true;
                      suppress.current = true;
                      return;
                    }
                    drag.current = { started: event.timeStamp, x: event.clientX, step: track.current!.offsetWidth, id: event.pointerId, moved: false };
                    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) paint(0,1,0);
                  }}
                  onPointerMove={event => {
                    const g = drag.current;
                    if (!g || g.id !== event.pointerId) return;
                    const dx = g.x - event.clientX;
                    if (Math.abs(dx) < 5 && !g.moved) return;
                    g.moved = true;
                    const delta = Math.max(-1, Math.min(1, dx / g.step));
                    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
                    paint(delta, reduced ? 0 : 1, reduced ? 0 : Math.min(1, Math.abs(delta) * 3));
                  }}
                  onPointerUp={event => release(event)}
                  onPointerCancel={event => release(event,true)}
                  onClick={event => {
                    if (busy.current || (event.detail && suppress.current)) return;
                    if (slot && (count > 2 || window.innerWidth <= 640)) return settle(Math.sign(slot));
                    setDetail(place);
                    dialog.current?.showModal();
                  }}>
                  <span className={styles.mask} style={{clipPath: `url(#${uid})`}}>
                    <Photo id={place.id} eager={band === 0 && !hidden} />
                    <span className={styles.overlay}>
                      <strong>{place.name}</strong>
                      <span className={styles.info}>
                        <span>{place.area} · {place.interest}<br />{place.description}</span>
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <dialog onClose={() => restart.current()} ref={dialog} className={styles.detail} aria-label={detail.name}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
          <p className="eyebrow">{location} · {detail.interest}</p>
          <h3 className="section-title">{detail.name}</h3>
          <p>{detail.description}</p>
          {captions[detail.id] && <small>Photo: {captions[detail.id]}</small>}
          <a className="button-primary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(detail.map)}`}>
            Open in Google Maps <SiteIcon name="external" />
          </a>
          <p>Ask the hotel on WhatsApp</p>
          {["Tour guide","Travel vehicle"].map(option => {
            const message = `Hello ${hotel.name}, could you suggest options and estimated costs for a ${option.toLowerCase()} for ${detail.name} (${location})?`;
            return <a key={option} className="button-outline" href={`${hotel.whatsappUrl}?text=${encodeURIComponent(message)}`}>{option} ↗</a>;
          })}
        </div>
      </dialog>
    </section>
  );
}

export default function Explorer() {
  return (
    <div className={styles.places}>
      {groups.map((places, band) => <Slider key={band} places={places} band={band} />)}
    </div>
  );
}
