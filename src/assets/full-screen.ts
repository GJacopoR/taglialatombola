// iPhone doesn't let web apps go full screen: there the page simply stays as it is
export const isFullScreenAvailable = (): boolean => Boolean(document.fullscreenEnabled);

export const isFullScreen = (): boolean => Boolean(document.fullscreenElement);

export const enterFullScreen = (): void => {
  isFullScreenAvailable() &&
    !isFullScreen() &&
    document.documentElement.requestFullscreen().catch(() => undefined);
};

export const exitFullScreen = (): void => {
  isFullScreen() && document.exitFullscreen().catch(() => undefined);
};
