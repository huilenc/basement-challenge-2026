/**
 * The filter behind the warp of a main button's hover glow (`#button-warp`):
 * drifting noise pushes the glow's pixels around, so it ripples for as long as
 * the button is hovered.
 * Rendered once per page. It costs nothing until then.
 */
export function ButtonWarpFilter() {
  return (
    <svg aria-hidden className="absolute size-0">
      <filter id="button-warp" x="-20%" y="-60%" width="140%" height="220%">
        <feTurbulence type="fractalNoise" baseFrequency="0.025 0.11" numOctaves="2" seed="7" result="noise">
          <animate attributeName="baseFrequency" values="0.025 0.11;0.045 0.17;0.025 0.11" dur="3s" repeatCount="indefinite" />
        </feTurbulence>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="26" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
