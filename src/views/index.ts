import panariello from "src/assets/images/panariello.webp";

// The home page is part of the app, the others are separate files
export const views = {
  caller: () => import("./caller-view"),
  constructor: () => import("./card-constructor"),
  player: () => import("./player-view"),
  print: () => import("./print-view"),
  tv: () => import("./tv-view"),
};

const loadEverything = (): void => {
  Object.values(views).forEach((loadView) => loadView());
  new Image().src = panariello;
};

// Pages and images are loaded right after the home page, so that then everything opens at once
export const preloadViews = (): void => {
  const waitForQuiet = (): void => {
    // Safari doesn't have requestIdleCallback
    "requestIdleCallback" in window
      ? window.requestIdleCallback(loadEverything, { timeout: 2000 })
      : setTimeout(loadEverything, 300);
  };

  document.readyState === "complete"
    ? waitForQuiet()
    : window.addEventListener("load", waitForQuiet, { once: true });
};
