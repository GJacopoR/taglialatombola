import { RefObject, useLayoutEffect, useRef, useState } from "react";

export interface ElementSize {
  height: number;
  width: number;
}

export const useElementSize = <T extends HTMLElement>(): [RefObject<T>, ElementSize] => {
  const ref = useRef<T>(null);
  const [size, setSize] = useState<ElementSize>({ height: 0, width: 0 });

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const updateSize = (): void => {
      const { clientHeight: height, clientWidth: width } = element;

      setSize((current) =>
        current.height === height && current.width === width ? current : { height, width }
      );
    };

    updateSize();

    // rotating the phone, resizing the window, browser bars coming and going
    const observer = new ResizeObserver(updateSize);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return [ref, size];
};
