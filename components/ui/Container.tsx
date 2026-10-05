import type { ComponentPropsWithoutRef } from "react";
import { clsx } from "clsx";

/**
 * Page gutter and max content width, shared by the header and every section.
 */
export function Container({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={clsx("mx-auto w-full max-w-359 px-3 md:px-8", className)}
      {...props}
    />
  );
}
