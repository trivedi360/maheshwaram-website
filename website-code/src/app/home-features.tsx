"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { AttractionCredit } from "@/components/attraction-credit";
import { PhotoDialog } from "@/components/gallery-viewer";
import { getVisibleGalleryGroups } from "@/content/property-photos";
import { LoadingLink } from "@/components/loading-link";
import { SiteIcon } from "@/components/site-icon";
import { attractions } from "@/content/attractions";
import files from "@/content/gallery-files.json";
import { approvedGuestReviews, approvedFeedbackUrl, type GuestReview } from "@/content/guest-reviews";
import { hotel, sitePages } from "@/content/site";
import styles from "./home-features.module.css";

const galleryPhotos = getVisibleGalleryGroups().flatMap(group => group.photos);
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

function Tile({ photos, onOpen }: { photos: string[]; onOpen: (src: string) => void }) {
  const [step, setStep] = useState(0);
  const frame = step % photos.length;
  const next = useRef<HTMLImageElement>(null);
  const busy = useRef(false);
  const revision = useRef(0);

  async function advance() {
    const image = next.current;
    if (!image || busy.current) return;
    busy.current = true;
    const request = revision.current;
    try {
      await image.decode();
      if (request === revision.current && next.current === image) setStep(i => i + 1);
    } catch {
      // Keep the current photo visible if its replacement cannot load.
    } finally {
      busy.current = false;
    }
  }

  const label = rooms[photos[frame].split("/")[0]];
  const upcoming = photos[(frame + 1) % photos.length];
  const previous = step > 0 ? photos[(step - 1) % photos.length] : null;
  return (
    <button type="button" className={styles.tile}
      aria-haspopup="dialog" aria-label={`Enlarge ${label} photo`}
      onPointerEnter={e => { if (e.pointerType === "mouse") advance(); }}
      onPointerMove={event => {
        if (event.pointerType !== "mouse") return;
        const tile = event.currentTarget;
        const bounds = tile.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        tile.style.setProperty("--lean-x", `${-y * 12}deg`);
        tile.style.setProperty("--lean-y", `${x * 12}deg`);
      }}
      onClick={() => {
        // Ignore any hover preview still decoding behind the dialog.
        revision.current++;
        onOpen(photos[frame]);
      }}>
      <span>
        {[upcoming, previous, photos[frame]].map(src => src && (
          <Image ref={src === upcoming ? next : undefined} key={src} src={`/assets/images/${src}`}
            fetchPriority={src === upcoming ? "low" : "auto"} alt="" fill sizes="(max-width: 760px) 50vw, (min-width: 90rem) 29rem, 33vw" />
        ))}
      </span>
      <strong>{label}</strong>
    </button>
  );
}

export function HotelGallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const gallery = section.current;
    if (!gallery || CSS.supports("(animation-timeline: view()) and (animation-range: cover 32% cover 52%)")) return;

    // Keep the same perspective and timing without native view timelines.
    gallery.dataset.manualScroll = "";
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (!motion.matches) return;
      const { top, height } = gallery.getBoundingClientRect();
      if (top > innerHeight || top + height < 0) return;
      const cover = (innerHeight - top) / (innerHeight + height);
      const progress = Math.min(1, Math.max(0, (cover - .32) / .2));
      gallery.style.setProperty("--recline", String(1 - progress * progress * (3 - 2 * progress)));
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      delete gallery.dataset.manualScroll;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  function openPhoto(file: string) {
    const index = galleryPhotos.findIndex(photo => photo.src === `/assets/images/${file}`);
    if (index !== -1) setSelected(index);
  }

  return (
    <section ref={section} className={styles.gallery} aria-labelledby="photo-preview-title">
      <div className="site-container">
        <div className={styles.title}>
          <h2 className="section-title" id="photo-preview-title">Gallery</h2>
          <LoadingLink className={`button-primary ${styles.galleryLink}`} href={sitePages.gallery.href}>
            View Gallery <SiteIcon name="arrow" />
          </LoadingLink>
        </div>
        <div className={styles.grid}>
          {tiles.map((photos, i) => <Tile key={i} photos={photos} onOpen={openPhoto} />)}
        </div>
        {selected !== null && (
          <PhotoDialog photos={galleryPhotos} initialIndex={selected} onDismiss={() => setSelected(null)} />
        )}
      </div>
    </section>
  );
}

function useRotation(count: number, delay: number, showPause = true) {
  const section = useRef<HTMLElement>(null);
  const { playing, paused, setPaused, reduced } = useAutoplay(section);
  const [slide, setSlide] = useState({ index: 0, previous: -1 });
  const move = useCallback((step: number) => {
    setSlide(({ index }) => ({ previous: index, index: (index + step + count) % count }));
  }, [count]);

  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = setInterval(() => {
      if (!document.hidden) move(1);
    }, delay);
    return () => clearInterval(timer);
  }, [move, delay, playing, count]);

  function choose(step: number) {
    setPaused(true);
    move(step);
  }

  const controls = (
    <div className={styles.controls}>
      <button onClick={() => choose(-1)} aria-label="Previous slide">←</button>
      {showPause && !reduced && <button onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>}
      <button onClick={() => choose(1)} aria-label="Next slide">→</button>
    </div>
  );
  return { ...slide, section, controls };
}

function FeedbackInvitation() {
  const [rating, setRating] = useState(0);
  const message = `Hello ${hotel.name}, I’d like to share feedback about my stay.${rating ? ` My rating is ${rating}/5.` : ""}`;
  return (
    <div className={styles.invitation}>
      <fieldset>
        <legend>How was your stay?</legend>
        <div>
          {[1, 2, 3, 4, 5].map(value => (
            <label key={value}>
              <input type="radio" name="stay-rating" aria-label={`${value} out of 5 stars`}
                checked={rating === value} onChange={() => setRating(value)} />
              <span aria-hidden="true">{value <= rating ? "★" : "☆"}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <a className="button-primary" href={`${hotel.whatsappUrl}?text=${encodeURIComponent(message)}`}>
        Share on WhatsApp <SiteIcon name="chat" />
      </a>
    </div>
  );
}

const previewReviews: GuestReview[] = process.env.NODE_ENV === "development" ? [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
].map((quote, i) => ({ quote, attribution: `Guest ${i + 1}`, rating: 5, avatar: `/assets/review-preview/${i + 1}.webp` })) : [];

export function GuestStories() {
  const reviews = approvedGuestReviews.length ? approvedGuestReviews : previewReviews;
  const count = reviews.length;
  const { index, previous, section, controls } = useRotation(Math.max(1, count), 8000, false);
  return (
    <section ref={section} className={styles.reviews} aria-labelledby="home-reviews-title">
      <div className={`site-container ${styles.split}`}>
        <div>
          <span className={styles.ornament} aria-hidden="true">“</span>
          <h2 className="section-title" id="home-reviews-title">Guest <em>Reviews</em></h2>
          {count ? (
            count > 1 && controls
          ) : <p>Stayed with us? Share your rating and a note with reception privately on WhatsApp.</p>}
          {approvedFeedbackUrl && <a className="text-link" href={approvedFeedbackUrl}>Write a review <SiteIcon name="external" /></a>}
        </div>
        {count ? (
          <div className={styles.book}>
            {reviews.map(({ attribution, quote, rating, avatar }, page) => (
              <figure key={quote} className={styles.quote} aria-hidden={page !== index}
                data-turning={page === previous && previous !== index}>
                <div className={styles.rating} role="img" aria-label={`${rating} out of 5 stars`}>
                  {"★".repeat(rating)}{"☆".repeat(5 - rating)}
                </div>
                <blockquote>{quote}</blockquote>
                <figcaption>
                  {avatar ? <Image src={avatar} width={48} height={48} alt="" /> :
                    <b>{attribution.split(" ").map(word => word[0]).join("").slice(0,2)}</b>}
                  {attribution}
                  <span>{page + 1} / {count}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : <FeedbackInvitation />}
      </div>
    </section>
  );
}

export function Destinations() {
  const { index, section, controls } = useRotation(attractions.length, 8000);
  const place = attractions[index];
  useEffect(() => {
    const card = section.current;
    if (!card) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function draw() {
      frame = 0;
      if (!card) return;
      const height = window.innerHeight;
      const { top, bottom } = card.getBoundingClientRect();
      if (!motion.matches && (top > height || bottom < 0)) return;
      const progress = motion.matches ? 1 : Math.max(0, Math.min(1, (height - top) / (height * .88)));
      // Start the heading before the arch settles into its full frame.
      const open = progress * progress * (3 - 2 * progress);
      const reveal = Math.max(0, Math.min(1, (open - .23) / .52));
      card.style.setProperty("--inset", String(1 - open));
      card.style.setProperty("--headline", String(reveal));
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
  }, [section]);
  return (
    <section ref={section} className={styles.places} aria-labelledby="about-title">
      <div className={`site-container ${styles.destination}`}>
        <h2 className="section-title" id="about-title">A welcome in <em>Sitamarhi.</em></h2>
        <div className={styles.details} key={place.image}>
          <p className={`eyebrow ${styles.placeLabel}`}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(attractions.length).padStart(2, "0")}</span>
            {place.location}
          </p>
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
