"use client";

import { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";

const FIRST_INPUT = [
  "pointerdown",
  "pointermove",
  "touchstart",
  "keydown",
  "scroll",
] as const;
const QUIET_DELAY = 2000;

/**
 * Resolves on the visitor's first input,
 * or a moment after the page has loaded
 */
function pageIsSettled() {
  return new Promise<void>((resolve) => {
    const options = {
      once: true,
      passive: true,
      capture: true,
    } as const;
    const done = () => {
      FIRST_INPUT.forEach((type) =>
        window.removeEventListener(type, done, options),
      );
      resolve();
    };

    FIRST_INPUT.forEach((type) => window.addEventListener(type, done, options));

    // A reload restores the scroll position before any listener is attached.
    if (window.scrollY > 0) return done();
    // A page whose animation is on screen from the start asks for the engine at once.
    if (document.querySelector("[data-animate-at-once]")) return done();
    const wait = () => window.setTimeout(done, QUIET_DELAY);
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
  });
}

const loadFeatures = () =>
  pageIsSettled()
    .then(() => import("@/lib/motionFeatures"))
    .then((module) => module.default);

/**
 * Makes Motion available to the `m` components below it.
 * They render as plain elements until the engine arrives.
 * No movement or scaling for reduced Motion.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
