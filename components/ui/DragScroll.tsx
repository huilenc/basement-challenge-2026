"use client";

import { useRef, MouseEvent, ReactNode } from "react";
import { useMotionValue, useMotionValueEvent, useReducedMotion, PanInfo } from "motion/react";
import * as m from "motion/react-m";

// A press that travels less than this is a click, not a drag.
const CLICK_SLOP = 6;
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

type DragScrollProps = {
  className?: string;
  children: ReactNode;
};

/**
 * A list that scrolls sideways and can also be grabbed and thrown with the
 * mouse: it keeps gliding after release and slows to a stop. Underneath it
 * is an ordinary scroll box, so touch, the keyboard, the wheel and a page
 * without JavaScript all scroll it as usual.
 */
export function DragScroll({
  className,
  children
}: DragScrollProps) {
  const list = useRef<HTMLUListElement>(null);
  const position = useMotionValue(0);
  const glide = useRef<{ stop: () => void } | null>(null);
  const dragged = useRef(false);
  const still = useReducedMotion();

  // The furthest the list can scroll. Past it there is nothing to show.
  const end = () => (list.current ? list.current.scrollWidth - list.current.clientWidth : 0);

  // The motion value drives the real scroll position.
  useMotionValueEvent(position, "change", (latest) => {
    if (list.current) list.current.scrollLeft = latest;
  });

  const onPanStart = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !list.current) return;
    glide.current?.stop();
    position.jump(list.current.scrollLeft);
    dragged.current = false;
  };

  const onPan = (event: PointerEvent, info: PanInfo) => {
    if (event.pointerType !== "mouse") return;
    if (Math.abs(info.offset.x) > CLICK_SLOP) dragged.current = true;
    // Held inside the ends, so dragging back from one responds at once.
    position.set(clamp(position.get() - info.delta.x, 0, end()));
  };

  const onPanEnd = async (event: PointerEvent, info: PanInfo) => {
    if (event.pointerType !== "mouse" || !list.current || still) return;

    // Already loaded: a pan cannot happen before the animation engine arrives.
    const { animate } = await import("@/lib/motionFeatures");
    const velocity = -info.velocity.x;

    // Inertia works out where to stop from the speed alone. The target it is
    // given only has to differ from the start, or Motion sees nothing to animate.
    glide.current = animate(position, position.get() + Math.sign(velocity), {
      type: "inertia",
      velocity,
      power: 0.6,
      timeConstant: 320,
      // Stop at an end, not past it.
      modifyTarget: (target) => clamp(target, 0, end()),
    });
  };

  // Letting go over a card must not open it.
  const onClickCapture = (event: MouseEvent) => {
    if (!dragged.current) return;
    dragged.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <m.ul
      ref={list}
      // Links and images have a drag of their own, which would take over the gesture
      onDragStartCapture={(event) => event.preventDefault()}
      onPanStart={onPanStart}
      onPan={onPan}
      onPanEnd={onPanEnd}
      onClickCapture={onClickCapture}
      className={className}
    >
      {children}
    </m.ul>
  );
}
