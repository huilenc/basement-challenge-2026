import { ReactNode } from "react";
import { withLineBreaks } from "@/lib/lineBreaks";
import { Container } from "@/components/ui/Container";
import { Text } from "@/components/ui/Text";
import { HeroGlow } from "./HeroGlow";

type BlogHeroProps = {
  heading: string;
  children?: ReactNode;
};


// Threshold table for the grain: noise below 0.51 becomes an opaque speck.
const NOISE_ALPHA = [...Array(51).fill(1), ...Array(49).fill(0)].join(" ");

/**
 * Top of the blog page: the heading over the orange glow.
 * Children sit below the heading, on top of the glow.
 */
export function BlogHero({
  heading,
  children
}: BlogHeroProps) {
  return (
    <section className="relative isolate overflow-hidden pt-2.75 pb-25.25 md:pt-24.5 md:pb-71.5">
      <GlowFilter id="hero-glow-sm" blur={30} />
      <GlowFilter id="hero-glow-md" blur={40} />
      {/* `overflow-anchor: none`: the glow never stops resizing, and a browser that restores the scroll position against it on reload lands in the wrong place. */}
      <HeroGlow className="absolute top-56 left-[-53.3%] -z-10 [overflow-anchor:none] h-133.75 w-[206.6%] md:top-99.75 md:left-[-13.75%] md:h-311 md:w-[127.5%]"
        />
      {/* The glow leaves a faint, shifting tint at the foot of the hero. This fades it
          to the page's black, so the hero meets the next section without a visible line. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 bg-linear-to-b from-transparent to-bg md:h-60" />

      <Container>
        <Text variant="display" className="max-w-89.5 whitespace-pre-line md:max-w-264.75">
          {withLineBreaks(heading)}
        </Text>

        {children && (
          <div className="mt-25 md:mt-[294.5px]">
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}

/**
 * The glow's layer effect from the design: a wide blur with film grain,
 * where the grain is black at 25% over about half of the blurred pixels.
 * The blur is fitted to the design render at each breakpoint.
 */
function GlowFilter({ id, blur }: { id: string; blur: number }) {
  return (
    <svg aria-hidden className="absolute size-0">
      <filter
        id={id}
        x="-20%"
        y="-20%"
        width="140%"
        height="140%"
        colorInterpolationFilters="sRGB"
      >
        <feGaussianBlur stdDeviation={blur} result="blur" />
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.7"
          numOctaves="3"
          seed="2734"
          stitchTiles="stitch"
          result="noise"
        />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="noiseAlpha" />
        <feComponentTransfer in="noiseAlpha" result="grainMask">
          <feFuncA type="discrete" tableValues={NOISE_ALPHA} />
        </feComponentTransfer>
        <feComposite in="grainMask" in2="blur" operator="in" result="grainShape" />
        <feFlood floodColor="rgb(0 0 0 / 0.25)" result="grainColor" />
        <feComposite in="grainColor" in2="grainShape" operator="in" result="sharpGrain" />
        <feGaussianBlur in="sharpGrain" stdDeviation="1" result="grain" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="grain" />
        </feMerge>
      </filter>
    </svg>
  );
}
