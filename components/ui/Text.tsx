import type { ComponentPropsWithoutRef, ElementType } from "react";
import { clsx } from "clsx";

  const variants = {
    display: "text-display-sm md:text-display",
    h1: "text-h2 md:text-h1",
    h2: "text-h2",
    lead: "text-lead-sm md:text-lead",
    body: "text-body",
    "body-medium": "text-body font-medium",
    "body-semibold": "text-body font-semibold",
    small: "text-small",
    "small-semibold": "text-small font-semibold",
    label: "font-mono text-label uppercase",
    caption: "text-caption",
  } as const;

  export type TextVariant = keyof typeof variants;

  const defaultTags: Record<TextVariant, ElementType> = {
    display: "h1",
    h1: "h1",
    h2: "h2",
    lead: "p",
    body: "p",
    "body-medium": "p",
    "body-semibold": "p",
    small: "p",
    "small-semibold": "p",
    label: "span",
    caption: "span",
  };

  type TextProps<T extends ElementType> = {
    as?: T;
    variant?: TextVariant;
    className?: string;
  } & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

  export function Text<T extends ElementType = "p">({
    as,
    variant = "body",
    className,
    ...props
  }: TextProps<T>) {
    const Component: ElementType = as ?? defaultTags[variant];

    return (
      <Component
        className={clsx(variants[variant], className)}
        {...props}
      />
    );
  }
