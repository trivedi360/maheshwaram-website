"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { GalleryPhoto } from "@/content/property-photos";
import styles from "./gallery-viewer.module.css";

export function GalleryViewer({ photos, children }: {
  photos: readonly GalleryPhoto[];
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);

  function openPhoto(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.altKey || event.shiftKey || !(event.target instanceof Element)) return;
    const trigger = event.target.closest<HTMLAnchorElement>("a[data-gallery-photo]");
    const selected = photos.findIndex(({ src }) => src === trigger?.dataset.galleryPhoto);
    if (selected < 0 || typeof HTMLDialogElement === "undefined") return;
    event.preventDefault();
    setIndex(selected);
  }

  return (
    <>
      <div onClick={openPhoto}>{children}</div>
      {index !== null && <PhotoDialog photos={photos} initialIndex={index} onDismiss={() => setIndex(null)} />}
    </>
  );
}

export function PhotoDialog({ photos, initialIndex, title, onDismiss }: {
  photos: readonly { src: string; alt: string; caption?: string }[];
  initialIndex: number;
  title?: string;
  onDismiss: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(initialIndex);
  const photo = photos[index];
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function step(direction: number) {
    setIndex(current => (current + direction + photos.length) % photos.length);
  }

  return (
    <dialog ref={dialog} aria-label="Photo viewer" className={styles.viewer}
      onClose={onDismiss}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}>
      <div className={styles.bar}>
        <p aria-live="polite" aria-atomic="true">
          <strong>{title ?? photo.caption}</strong>
          <span> · {index + 1} / {photos.length}</span>
        </p>
        <button type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}>×</button>
      </div>
      <div className={styles.frame}>
        <Image key={photo.src} src={photo.src} alt={photo.alt} width={1800} height={1200}
          onLoad={event => {
            const image = event.currentTarget;
            image.style.setProperty("--ratio", String(image.naturalWidth / image.naturalHeight));
          }}
          loading="eager" sizes="(max-width: 760px) 94vw, 75vw" />
        {photos.length > 1 && [-1, 1].map(direction => (
          <button key={direction} type="button" className={styles.side}
            aria-label={direction < 0 ? "Previous photo" : "Next photo"} onClick={() => step(direction)}>
            <span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={direction < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
              </svg>
            </span>
          </button>
        ))}
      </div>
    </dialog>
  );
}
