// Keeping the animation engine in its own file so it loads as a separate chunk.
export { domMax as default } from "motion/react";
// For a component that starts an animation by hand, once the engine is here.
export { animate } from "motion/react";
