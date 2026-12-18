"use client";

import { useEffect, useState, type ReactNode } from "react";

const showAfter = 240;
const minimumVisibleTime = 220;
const maximumWait = 3000;

export function InitialLoadIndicator({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (document.readyState === "complete") return;

    let shownAt: number | undefined;
    let hideTimer: number | undefined;
    const showTimer = window.setTimeout(() => {
      shownAt = performance.now();
      setVisible(true);
    }, showAfter);
    const limitTimer = window.setTimeout(() => setVisible(false), maximumWait);

    function finish() {
      window.clearTimeout(showTimer);
      if (shownAt === undefined) return;

      hideTimer = window.setTimeout(
        () => setVisible(false),
        Math.max(0, minimumVisibleTime - (performance.now() - shownAt)),
      );
    }

    window.addEventListener("load", finish, { once: true });

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(limitTimer);
      window.removeEventListener("load", finish);
    };
  }, []);

  return visible ? children : null;
}
