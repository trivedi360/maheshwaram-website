"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./facilities.module.css";

export function FacilityNav({ links }: { links: { id: string; label: string }[] }) {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState(links[0].id);

  useEffect(() => {
    function syncHash() {
      const selected = links.find(link => "#" + link.id === window.location.hash);
      setActive((selected ?? links[0]).id);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [links]);

  useEffect(() => {
    const bar = nav.current;
    const link = bar?.querySelector<HTMLElement>("[aria-current]");
    if (!bar || !link) return;
    const offset = link.getBoundingClientRect().left - bar.getBoundingClientRect().left;
    if (offset < 0 || offset + link.offsetWidth > bar.clientWidth) {
      bar.scrollBy({ left: offset + (link.offsetWidth - bar.clientWidth) / 2 });
    }
  }, [active]);

  return (
    <nav ref={nav} className={styles.categories} aria-label="Facilities on this page">
      {links.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
      ))}
    </nav>
  );
}
