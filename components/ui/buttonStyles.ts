import { clsx } from "clsx";

const label = "font-mono text-label uppercase whitespace-nowrap";

// The glow of the Figma main button, shown on hover: a light rising from the
// bottom edge, in the color set by `--glow`. At rest the button is a flat color.
// The filter in `ButtonWarpFilter` keeps the glow rippling for as long as the
// hover lasts. With reduced motion it is the still glow of the design.
const hoverGlow = clsx(
  "relative isolate overflow-hidden",
  // The layer runs 12px past the button, so the ripples have glow to pull in from outside.
  "before:absolute before:-inset-3 before:-z-10",
  "before:bg-[radial-gradient(43%_60%_at_50%_calc(100%-12px),var(--glow),transparent)]",
  "before:filter-[url(#button-warp)] motion-reduce:before:filter-none",
  "before:origin-bottom before:scale-x-50 before:scale-y-150 before:opacity-0",
  "before:transition-[opacity,scale] before:duration-500 before:ease-out",
  "hover:before:scale-100 hover:before:opacity-100",
  "transition-transform duration-150 active:scale-[0.98]",
);

const kinds = {
  main: clsx(
    label,
    hoverGlow,
    "inline-flex h-9 cursor-pointer items-center justify-center rounded-lg px-8 shadow-button",
  ),
  secondary: clsx(
    label,
    "inline-flex items-center justify-center rounded px-2 py-1 leading-[0.9]",
  ),
} as const;

const variants = {
  "main-dark": clsx(
    kinds.main,
    "bg-basement-black text-basement-white [--glow:rgb(190_190_190/0.3)]"
  ),
  // Dark on a light section and light on a dark one, as the two Figma variants.
  "main-themed": clsx(
    kinds.main,
    "bg-(--button) text-(--button-text) [--glow:var(--button-glow)]"
  ),
  "main-light": clsx(
    kinds.main,
    "bg-[#f8f8f8] text-basement-black [--glow:rgb(0_0_0/0.3)]"
  ),
  "secondary-orange": clsx(
    kinds.secondary,
    "bg-basement-orange text-basement-black"
  ),
  "secondary-light": clsx(
    kinds.secondary,
    "bg-(--chip) text-basement-black"
  ),
  "secondary-grey": clsx(
    kinds.secondary,
    "bg-basement-grey text-basement-white"
  ),
} as const;

export type ButtonVariant = keyof typeof variants;

/**
 * Button look for any element: <button>, <a> or <Link>.
 */
export function buttonStyles(
  variant: ButtonVariant,
  className?: string
) {
  return clsx(variants[variant], className);
}
