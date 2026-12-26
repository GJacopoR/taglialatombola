import { useEffect } from "react";

// Keeps the screen on while the numbers are being called. Where it isn't supported, the device simply follows its settings
export const useWakeLock = (): void => {
  useEffect(() => {
    if (!("wakeLock" in navigator)) return;

    let isActive = true;
    let wakeLock: WakeLockSentinel | undefined;

    const requestWakeLock = async (): Promise<void> => {
      if (document.visibilityState !== "visible") return;

      try {
        const newWakeLock = await navigator.wakeLock.request("screen");
        isActive ? (wakeLock = newWakeLock) : newWakeLock.release();
      } catch {
        // low battery or energy saving: nothing to do
      }
    };

    requestWakeLock();

    // the lock gets lost every time the app goes in background
    document.addEventListener("visibilitychange", requestWakeLock);

    return () => {
      isActive = false;
      document.removeEventListener("visibilitychange", requestWakeLock);
      wakeLock?.release();
    };
  }, []);
};
