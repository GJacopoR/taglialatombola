// who asked the device for less motion doesn't get fireworks and shaking baskets
export const isMotionReduced = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
