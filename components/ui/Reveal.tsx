"use client";

import { ReactNode } from "react";
import * as m from "motion/react-m";

type RevealProps = {
  className?: string;
  children: ReactNode;
};

/**
* Fades its content in and lifts it into place
* the first time it scrolls into view.
* For decoration below the fold: the content
* stays hidden until the animation engine has loaded.
*/
export function Reveal({
  className,
  children,
}: RevealProps) {
  return (
    <m.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.4,
      }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </m.div>
  )
}
