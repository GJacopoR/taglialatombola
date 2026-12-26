import { useEffect, useState } from "react";

const ACTIVITY_EVENTS = ["keydown", "pointerdown", "pointermove"];

// True when nobody has touched anything for a while
export const useIsIdle = (milliseconds: number): boolean => {
  const [isIdle, setIsIdle] = useState<boolean>(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const handleActivity = (): void => {
      clearTimeout(timeout);
      setIsIdle(false);
      timeout = setTimeout(() => setIsIdle(true), milliseconds);
    };

    handleActivity();
    ACTIVITY_EVENTS.forEach((event) => window.addEventListener(event, handleActivity));

    return () => {
      clearTimeout(timeout);
      ACTIVITY_EVENTS.forEach((event) => window.removeEventListener(event, handleActivity));
    };
  }, [milliseconds]);

  return isIdle;
};
