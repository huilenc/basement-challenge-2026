"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import * as m from "motion/react-m";

type RevealProps = {
  className?: string;
  children: ReactNode;
};

// How much of the noise passes as the reveal runs: none of it at 0, all of it at 1.
const SLOPE = 30;
const intercept = (progress: number) => -SLOPE * (0.85 - progress);
// The specks start many times brighter than the content and settle to its own level.
const BOOST = 9;
const gain = (progress: number) => 1 + BOOST * (1 - progress) ** 2;

/**
   * Brings its content in like an old television finding its signal, the first
   * time it scrolls into view: flickering specks of static, brighter than the
   * content itself, fill it in and settle while it lifts into place. With
   * reduced motion the content is simply there.
   */
export function Reveal({ className, children }: RevealProps) {
  const filterId = useId();
  const noise = useRef<SVGFETurbulenceElement>(null);
  const threshold = useRef<SVGFEFuncAElement>(null);
  const brightness = useRef<SVGFEFuncAElement>(null);
  const [settled, setSettled] = useState(false);

  return (
    <m.div
      // `--progress` is only a number for Motion to animate: `onUpdate` reads it.
      initial={{ "--progress": 0, y: 40 }}
      whileInView={{ "--progress": 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 15% 0px" }}
      // The reveal runs at a steady pace, so the static has time to be seen.
      transition={{
        "--progress": { duration: 4, ease: "linear" },
        y: { duration: 3, ease: [0.22, 1, 0.36, 1] },
      }}
      onUpdate={(latest) => {
        const progress = Number(latest["--progress"]);
        threshold.current?.setAttribute("intercept", String(intercept(progress)));
        brightness.current?.setAttribute("slope", String(gain(progress)));
        // A new seed redraws the noise, which is what makes the static flicker.
        noise.current?.setAttribute("seed", String(Math.round(progress * 40)));
      }}
      onAnimationComplete={() => setSettled(true)}
      style={{ filter: settled ? undefined : `url(#${filterId})`
}}
      // The `!` lets the class win over the inline filter above.
      className={`motion-reduce:filter-none! ${className ?? ""}`}
    >
      {!settled && (
        <svg aria-hidden className="absolute size-0">
          <filter id={filterId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence ref={noise} type="fractalNoise" baseFrequency="0.55" numOctaves="1" seed="0" result="noise" />
            {/* Copy the noise's red channel into alpha, then keep the specks above the threshold. */}
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" />
            <feComponentTransfer result="specks">
              <feFuncA ref={threshold} type="linear" slope={SLOPE} intercept={intercept(0)} />
            </feComponentTransfer>
            <feMerge result="picture">
              <feMergeNode in="sheet" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
            <feComposite in="sourceGraphic" in2="specks" operator="in" />
            <feComponentTransfer>
              <feFuncA ref={brightness} type="linear" slope={gain(0)} />
            </feComponentTransfer>
          </filter>
        </svg>
      )}
      {children}
    </m.div>
  );
}
