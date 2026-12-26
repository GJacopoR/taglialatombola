import { useEffect, useRef } from "react";
import PanarielloComponent from "./panariello";
import { useAppSelector } from "../../slice/hooks";
import * as caller from "../../slice/caller-slice";
import { isMotionReduced } from "../../assets/motion";

const SHAKE_DURATION = 700;

const SHAKE_KEYFRAMES: Keyframe[] = [0, -20, 18, -15, 12, -7, 3, 0].map((degrees) => ({
  transform: `rotate(${degrees}deg)`,
}));

interface PanarielloProps {
  className?: string;
}

// Shakes every time a number is called. It starts together with the number, so nobody has to wait for it
function Panariello({ className }: PanarielloProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const shakeRef = useRef<Animation>();

  const calledNumbers: number = useAppSelector(caller.selectHistory).length;
  const previousCalledNumbers = useRef<number>(calledNumbers);

  useEffect(() => {
    const isNewNumber: boolean = calledNumbers > previousCalledNumbers.current;
    previousCalledNumbers.current = calledNumbers;

    if (!isNewNumber || isMotionReduced()) return;

    // calling fast, only the last shake counts
    shakeRef.current?.cancel();
    shakeRef.current = imageRef.current?.animate?.(SHAKE_KEYFRAMES, {
      duration: SHAKE_DURATION,
      easing: "ease-in-out",
    });
  }, [calledNumbers]);

  return <PanarielloComponent className={className} imageRef={imageRef} />;
}

export default Panariello;
