"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function GalleryEffects({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const page = root.current!;
    const nav = page.querySelector("nav")!;
    const links = Array.from(nav.querySelectorAll("a"));
    const headings = links.map(link => document.getElementById(link.hash.slice(1))!);
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const visible = new Set<HTMLElement>();
    let current = -1;
    let frame = 0;
    let resized = true;
    const sizes = new WeakMap<HTMLElement, string>();

    function update() {
      frame = 0;
      const height = window.innerHeight;
      const threshold = nav.getBoundingClientRect().bottom + 48;
      let active = 0;
      headings.forEach((heading, i) => {
        if (heading.getBoundingClientRect().top <= threshold) active = i;
      });
      if (active !== current) {
        links[current]?.removeAttribute("aria-current");
        current = active;
        links[active].setAttribute("aria-current", "location");
        resized = true;
      }
      if (resized) {
        resized = false;
        const link = links[active];
        const offset = link.getBoundingClientRect().left - nav.getBoundingClientRect().left;
        if (active === 0 || offset < 0 || offset + link.offsetWidth > nav.clientWidth) {
          nav.scrollBy({left: offset - (nav.clientWidth - link.offsetWidth) / 2, behavior: media.matches || active === 0 ? "instant" : "smooth"});
        }
      }
      // Resize just the mask. The photo keeps its original crop as it opens.
      if (media.matches) return;
      const changes: [HTMLElement, string][] = [];
      visible.forEach(photo => {
        const rect = photo.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (height - rect.top) / Math.min(rect.height, height * .72)));
        const size = (30 + 70 * progress * (2 - progress)).toFixed(1) + "%";
        if (sizes.get(photo) !== size) changes.push([photo, size]);
      });
      changes.forEach(([photo, size]) => {
        sizes.set(photo, size);
        photo.style.setProperty("--opening", size);
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function resize() { resized = true; schedule(); }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const photo = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(photo);
        else visible.delete(photo);
      });
      schedule();
    }, {rootMargin: "160px"});
    page.querySelectorAll("[data-gallery-photo]").forEach(photo => observer.observe(photo));
    update();
    media.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, {passive:true});
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      media.removeEventListener("change", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={root}>{children}</div>;
}
