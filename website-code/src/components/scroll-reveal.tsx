"use client";

import { useEffect, useRef, type ReactNode } from "react";

const revealMargin = 48;
const pending = new Map<Element, boolean>();
const animating = new Set<Element>();
let observer: IntersectionObserver | undefined;
let motionPreference: MediaQueryList | undefined;

function releaseUnusedResources() {
  if (pending.size === 0) {
    observer?.disconnect();
    observer = undefined;
  }

  if (pending.size === 0 && animating.size === 0) {
    motionPreference?.removeEventListener("change", handleMotionPreference);
    motionPreference = undefined;
  }
}

function clearReveal(target: Element) {
  if (pending.delete(target)) observer?.unobserve(target);
  if (animating.delete(target)) target.removeAttribute("data-reveal-active");
  releaseUnusedResources();
}

function handleMotionPreference(event: MediaQueryListEvent) {
  if (event.matches) return;

  pending.clear();
  for (const target of animating) target.removeAttribute("data-reveal-active");
  animating.clear();
  releaseUnusedResources();
}

function handleIntersections(entries: IntersectionObserverEntry[], source: IntersectionObserver) {
  if (source !== observer) return;

  for (const entry of entries) {
    const { target, boundingClientRect, isIntersecting, rootBounds } = entry;
    const isFirstObservation = pending.get(target);
    if (isFirstObservation === undefined) continue;

    if (!isIntersecting) {
      pending.set(target, false);
      continue;
    }

    observer?.unobserve(target);
    pending.delete(target);

    // The observer includes a small area below the viewport so motion can begin offscreen.
    const alreadyVisible = isFirstObservation && rootBounds &&
      boundingClientRect.top < rootBounds.bottom - revealMargin;

    if (alreadyVisible || target.matches(":focus-within") || !motionPreference?.matches) {
      continue;
    }

    animating.add(target);
    target.setAttribute("data-reveal-active", "");
  }

  releaseUnusedResources();
}

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  effect?: "fade" | "rise";
  stagger?: boolean;
  slow?: boolean;
};

/** Wrap a decorative element or a small group of direct children with stable layout. */
export function ScrollReveal({
  children,
  className,
  effect = "rise",
  stagger = false,
  slow = false,
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || typeof IntersectionObserver !== "function" || typeof matchMedia !== "function") {
      return;
    }

    const preference = motionPreference ?? matchMedia("(prefers-reduced-motion: no-preference)");
    if (!preference.matches) return;

    if (!motionPreference) {
      motionPreference = preference;
      preference.addEventListener("change", handleMotionPreference);
    }

    observer ??= new IntersectionObserver(handleIntersections, {
      rootMargin: `0px 0px ${revealMargin}px 0px`,
    });
    pending.set(element, true);
    observer.observe(element);

    return () => clearReveal(element);
  }, []);

  return (
    <div
      ref={elementRef}
      className={className}
      data-reveal={effect}
      data-reveal-stagger={stagger || undefined}
      data-reveal-slow={slow || undefined}
      onFocusCapture={(event) => clearReveal(event.currentTarget)}
      onAnimationEnd={(event) => {
        const lastTarget = stagger ? event.currentTarget.lastElementChild : event.currentTarget;
        if (event.animationName === "scroll-reveal" && event.target === lastTarget) {
          clearReveal(event.currentTarget);
        }
      }}
    >
      {children}
    </div>
  );
}
