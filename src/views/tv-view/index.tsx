import TvViewComponent from "./tv-view";
import { useEffect, useRef } from "react";
import { callerCards } from "../../assets/caller-cards";
import { enterFullScreen, exitFullScreen, isFullScreenAvailable } from "../../assets/full-screen";
import { useCaller } from "../../assets/useCaller";
import { useIsIdle } from "../../assets/useIsIdle";
import { NavigateFunction, useNavigate } from "react-router-dom";

const IDLE_TIME = 5000;

const PREVIOUS_NUMBERS = 5;

function TvView() {
  const navigate: NavigateFunction = useNavigate();

  const controlsRef = useRef<HTMLElement>(null);
  const isIdle: boolean = useIsIdle(IDLE_TIME);

  const {
    areNumbersOver,
    handleAutoSwitch,
    handleExtract,
    handleRepeat,
    history,
    isAutoMode,
    isSmorfiaMode,
    lastMeaning,
    lastTombolaNumber,
  } = useCaller();

  const handleExtractRef = useRef(handleExtract);
  handleExtractRef.current = handleExtract;

  // Made for remote controls: left and right move among the buttons, OK presses them.
  // When no button is selected OK calls a number, as the space bar does
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      const controls = [
        ...(controlsRef.current?.querySelectorAll<HTMLElement>("button:not([disabled]), input") || []),
      ];
      const position: number = controls.indexOf(document.activeElement as HTMLElement);

      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const step: number = e.key === "ArrowRight" ? 1 : -1;

        e.preventDefault();
        controls[position < 0 ? 0 : (position + step + controls.length) % controls.length]?.focus();
      } else if ((e.key === "Enter" || e.key === " ") && document.activeElement === document.body) {
        e.preventDefault();
        handleExtractRef.current();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => exitFullScreen, []);

  const handleBack = (): void => {
    navigate("/caller", { replace: true });
  };

  return (
    <TvViewComponent
      areNumbersOver={areNumbersOver}
      callerCards={callerCards}
      controlsRef={controlsRef}
      isAutoMode={isAutoMode}
      isFullScreenAvailable={isFullScreenAvailable()}
      isIdle={isIdle}
      lastMeaning={isSmorfiaMode ? lastMeaning : undefined}
      lastTombolaNumber={lastTombolaNumber}
      onAutoSwitchClick={handleAutoSwitch}
      onBackClick={handleBack}
      onCallClick={handleExtract}
      onFullScreenClick={enterFullScreen}
      onRepeatClick={handleRepeat}
      previousNumbers={history.slice(-PREVIOUS_NUMBERS - 1, -1).reverse()}
    />
  );
}

export default TvView;
