type ArrowIconProps = {
  direction: "left" | "right";
  className?: string;
};

/**
 * A short arrow in the current text color. Decoration: pair it with a label.
 */
export function ArrowIcon({ direction, className }: ArrowIconProps) {
  return (
    <svg
      aria-hidden
      width="10"
      height="8"
      viewBox="0 0 10 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className={className}
    >
      <path d={direction === "right" ? "M0 4h9M6 1l3 3-3 3" : "M10 4H1M4 1L1 4l3 3"} />
    </svg>
  );
}
