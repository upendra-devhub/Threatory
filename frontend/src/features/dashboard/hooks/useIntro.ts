"use client";

import { useEffect, useLayoutEffect, useState } from "react";

const EXPO = "cubic-bezier(.16,1,.3,1)";
const QUINT = "cubic-bezier(.22,1,.36,1)";
const QUART = "cubic-bezier(.25,1,.5,1)";
const TYPE = "cubic-bezier(.22,.85,.24,1)";
const HARD_DEADLINE_MS = 3000;

let shellIntroPlayed = false;
let contentIntroPlayed = false;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Test-only helper so unit tests can reset module-level playback tracking cleanly. */
export function __resetIntroForTests(): void {
  shellIntroPlayed = false;
  contentIntroPlayed = false;
}

function animateSafe(
  el: Element,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
  bucket: Animation[]
): void {
  const target = el as HTMLElement;
  if (typeof target.animate !== "function") {
    return;
  }
  const anim = target.animate(keyframes, { ...options, fill: "backwards" });
  anim.onfinish = () => {
    try {
      anim.cancel();
    } catch {
      // Ignore cancellation errors on detached nodes
    }
  };
  bucket.push(anim);
}

function cancelAll(anims: Animation[]): void {
  for (const anim of anims) {
    try {
      anim.cancel();
    } catch {
      // Ignore already cancelled animations
    }
  }
}

export interface UseIntroOptions {
  dataReady: boolean;
}

export function useIntro({ dataReady }: UseIntroOptions): { playIntro: boolean } {
  const [playIntro, setPlayIntro] = useState(() => !contentIntroPlayed && !prefersReducedMotion());

  // First stage: shell brand/nav + header rule/title/sub (runs once on initial page load)
  useLayoutEffect(() => {
    if (shellIntroPlayed || prefersReducedMotion()) {
      return;
    }
    shellIntroPlayed = true;

    const active: Animation[] = [];

    document.querySelectorAll('[data-intro="brand"]').forEach((el) => {
      animateSafe(
        el,
        [
          { opacity: 0, transform: "scale(0.9)" },
          { opacity: 1, transform: "scale(1)" },
        ],
        { duration: 700, delay: 0, easing: EXPO },
        active
      );
    });

    document.querySelectorAll('[data-intro="nav"]').forEach((el, idx) => {
      animateSafe(
        el,
        [
          { opacity: 0, transform: "translateY(7px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 550, delay: idx * 40, easing: QUINT },
        active
      );
    });

    document.querySelectorAll('[data-intro="rule"]').forEach((el) => {
      animateSafe(
        el,
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration: 600, delay: 100, easing: QUART },
        active
      );
    });

    document.querySelectorAll('[data-intro="title"]').forEach((el, idx) => {
      animateSafe(
        el,
        [{ transform: "translateY(120%)" }, { transform: "translateY(0)" }],
        { duration: 900, delay: 160 + idx * 90, easing: TYPE },
        active
      );
    });

    document.querySelectorAll('[data-intro="sub"]').forEach((el) => {
      animateSafe(
        el,
        [
          { opacity: 0, transform: "translateY(12px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 700, delay: 400, easing: QUINT },
        active
      );
    });

    const deadlineTimer = window.setTimeout(() => cancelAll(active), HARD_DEADLINE_MS);

    return () => {
      window.clearTimeout(deadlineTimer);
      cancelAll(active);
    };
  }, []);

  // Second stage: dashboard data/CTA/panels/stats/rows/bars (runs once when query resolves)
  useLayoutEffect(() => {
    if (!dataReady || contentIntroPlayed || prefersReducedMotion()) {
      return;
    }
    contentIntroPlayed = true;

    const active: Animation[] = [];

    document.querySelectorAll('[data-intro="cta"]').forEach((el) => {
      animateSafe(
        el,
        [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
        { duration: 660, delay: 300, easing: EXPO },
        active
      );
    });

    document.querySelectorAll('[data-intro="stat"]').forEach((el, idx) => {
      animateSafe(
        el,
        [
          { opacity: 0, transform: "translateY(12px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 660, delay: 500 + idx * 85, easing: QUINT },
        active
      );
    });

    document.querySelectorAll('[data-intro="vrule"]').forEach((el) => {
      animateSafe(
        el,
        [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }],
        { duration: 600, delay: 500, easing: QUART },
        active
      );
    });

    document.querySelectorAll('[data-intro="panel"]').forEach((el, idx) => {
      animateSafe(
        el,
        [
          { opacity: 0, transform: "translateY(14px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 700, delay: 700 + idx * 90, easing: QUINT },
        active
      );
    });

    document.querySelectorAll('[data-intro="bar"]').forEach((el, idx) => {
      animateSafe(
        el,
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration: 600, delay: 780 + idx * 70, easing: QUART },
        active
      );
    });

    Array.from(document.querySelectorAll('[data-intro="row"]'))
      .slice(0, 8)
      .forEach((el, idx) => {
        animateSafe(
          el,
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 550, delay: 950 + idx * 40, easing: QUINT },
          active
        );
      });

    const deadlineTimer = window.setTimeout(() => cancelAll(active), HARD_DEADLINE_MS);

    return () => {
      window.clearTimeout(deadlineTimer);
      cancelAll(active);
    };
  }, [dataReady]);

  // Turn off playIntro after initial Recharts animation completes so theme changes never re-animate it
  useEffect(() => {
    if (!dataReady || !playIntro) {
      return;
    }
    const timer = window.setTimeout(() => setPlayIntro(false), 1100);
    return () => window.clearTimeout(timer);
  }, [dataReady, playIntro]);

  return { playIntro };
}
