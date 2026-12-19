"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { GalleryPhoto } from "@/content/property-photos";
import styles from "./gallery-viewer.module.css";

export function GalleryViewer({
  photos,
  children,
}: {
  photos: readonly GalleryPhoto[];
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  function openPhoto(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.altKey || event.shiftKey || !(event.target instanceof Element)) return;

    const trigger = event.target.closest<HTMLAnchorElement>("a[data-gallery-photo]");
    const dialog = dialogRef.current;
    const selected = photos.findIndex(({ src }) => src === trigger?.dataset.galleryPhoto);
    if (!trigger || selected < 0 || !dialog || typeof dialog.showModal !== "function") return;

    event.preventDefault();
    triggerRef.current = trigger;
    setIndex(selected);
    dialog.showModal();
  }

  function step(direction: number) {
    setIndex((current) => (current + direction + photos.length) % photos.length);
  }

  return (
    <>
      <div onClick={openPhoto}>{children}</div>
      <dialog
        className={styles.viewer}
        ref={dialogRef}
        aria-label="Property photo viewer"
        onClose={() => triggerRef.current?.focus()}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <div className={styles.viewerHeader}>
          <p aria-live="polite">{photo.caption} · {index + 1} of {photos.length}</p>
          <button className="button-outline" type="button" onClick={() => dialogRef.current?.close()}>
            Close photo
          </button>
        </div>
        <div className={styles.image}>
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 56rem) 92vw, 56rem" />
        </div>
        {photos.length > 1 && (
          <div className={styles.viewerControls}>
            <button className="button-outline" type="button" onClick={() => step(-1)}>Previous</button>
            <button className="button-outline" type="button" onClick={() => step(1)}>Next</button>
          </div>
        )}
      </dialog>
    </>
  );
}
