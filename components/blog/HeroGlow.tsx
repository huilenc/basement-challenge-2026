"use client";

  import { useReducedMotion } from "motion/react";
  import * as m from "motion/react-m";

  type HeroGlowProps = {
    /** Position and size of the glow. */
    className?: string;
  };

  // How long one wave of light takes to leave the glow and fade out.
  const WAVE = 7;
  // Waves in the air at once, evenly spaced in time.
  const WAVES = [0, WAVE / 3, (WAVE * 2) / 3];

  /**
   * The orange glow behind the hero, lit like a low sun seen from far away:
   * soft waves of light leave its edge as it swells and dims very slightly.
   * its body swells and dims very slightly. Stays still when reduced motion
   * is asked for.
   */
  export function HeroGlow({ className }: HeroGlowProps) {
    const still = useReducedMotion();

    return (
      <div aria-hidden className={className}>
        {/* The waves are always in the page, invisible, so server and browser agree on the markup. */}
        {WAVES.map((delay) => (
          <m.div
            key={delay}
            initial={{ scale: 1, opacity: 0 }}
            animate={still ? undefined : { scale: [1, 1.3], opacity: [0, 0.75, 0] }}
            transition={{ duration: WAVE, delay, ease: "easeOut", repeat: Infinity, times: [0, 0.25, 1] }}
            className="absolute inset-0 rounded-[50%] bg-[radial-gradient(closest-side,var(--color-basement-orange)_76%,transparent)] will-change-transform"
          />
        ))}

        <m.div
          animate={still ? undefined : { scale: [1, 1.025, 1], opacity: [1, 0.9, 1] }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
          className="absolute inset-0 rounded-[50%] bg-hero-glow filter-[url(#hero-glow-sm)] will-change-transform md:filter-[url(#hero-glow-md)]"
        />
      </div>
    );
  }
