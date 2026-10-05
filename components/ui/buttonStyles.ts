import { clsx } from "clsx";

const label = "font-mono text-label uppercase whitespace-nowrap";

const kinds = {
  main: clsx(
    label,
    "inline-flex h-9 items-center justify-center rounded-lg px-8 shadow-button",
  ),
  secondary: clsx(
    label,
    "inline-flex items-center justify-center rounded px-1.5 py-0.75 leading-[0.9] md:px-2 md:py-1",
  ),
} as const;

const variants = {
  "main-dark": clsx(
    kinds.main,
    "bg-button-dark text-basement-white"
  ),
  // The navbar CTA in the Figma page: main button without the bottom glow.
  "main-dark-flat": clsx(
    kinds.main,
    "bg-basement-black text-basement-white"
  ),
  "main-light": clsx(
    kinds.main,
    "bg-button-light text-basement-black"
  ),
  "secondary-orange": clsx(
    kinds.secondary,
    "bg-basement-orange text-basement-black"
  ),
  "secondary-light": clsx(
    kinds.secondary,
    "bg-white text-basement-black"
  ),
  "secondary-grey": clsx(
    kinds.secondary,
    "bg-basement-grey text-white"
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
