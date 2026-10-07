"use client";

import { PointerEvent, ReactNode } from "react";
import { useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import * as m from "motion/react-m";

const TURN = { stiffness: 100, damping: 20, mass: 0.6 };
const FADE = { stiffness: 220, damping: 30 };

// `lit` is the stretch of border facing the mouse, `dim` the rest of it.
const tones = {
  light: { lit: "rgb(255 255 255)", dim: "rgb(255 255 255 / 0.12)" },
  dark: { lit: "rgb(255 255 255 / 0.4)", dim: "rgb(255 255 255 / 0.04)" },
};

type GlassCardProps = {
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
};

/**
  * The `<article>` of a card, with an edge that catches the light like glass.
  * At rest the whole border shines evenly. Under the mouse, the shine gathers
  * on the side of the border facing the cursor and travels around the edge as
  * the cursor moves, while the far side dims. Mouse only: touch has no hover.
  */
export function GlassCard({ tone = "light", className, children }:
GlassCardProps) {
  // Degrees clockwise from the top of the card, as `conic-gradient` counts them.
  const target = useMotionValue(0);
  const angle = useSpring(target, TURN);
  const opacity = useSpring(0, FADE);

  const angleTo = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - (box.top + box.height / 2);
    return (Math.atan2(x, -y) * 180) / Math.PI;
  };

  const onPointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const next = angleTo(event);
    target.jump(next);
    angle.jump(next);
    opacity.set(1);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    // Take the short way round: from 350 to 10 degrees is 20 forward, not 340 back.
    const current = target.get();
    const turn = ((angleTo(event) - current + 540) % 360) - 180;
    target.set(current + turn);
  };

  const { lit, dim } = tones[tone];
  const edge = useMotionTemplate`conic-gradient(from ${angle}deg, ${lit} 0deg, ${lit} 16deg, ${dim} 95deg, ${dim} 265deg, ${lit} 300deg, ${lit} 360deg)`;

  return (
    <article
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={() => opacity.set(0)}
      className={`group relative transition-[border-color] duration-300 hover:border-transparent ${className ?? ""}`}
    >
      <m.div
        aria-hidden
        style={{ opacity, background: edge }}
        className="pointer-events-none absolute -inset-px rounded-[inherit] p-px mask-ring"
      />

      {children}
    </article>
  );
}
