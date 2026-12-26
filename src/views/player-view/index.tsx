import { useAppDispatch, useAppSelector } from "../../slice/hooks";
import * as player from "../../slice/player-slice";
import PlayerViewComponent from "./player-view";
import * as modal from "../../slice/modal-slice";
import { useEffect } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import type { FireworksOptions } from "@fireworks-js/react";
import { CARDS_GAP, getCardsLayout } from "../../assets/cards-layout";
import { useElementSize } from "../../assets/useElementSize";

// who asked the device for less motion doesn't get the fireworks
const isMotionReduced: boolean = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const fireworksOptions: FireworksOptions = {
  autoresize: true,
  opacity: 0.5,
  acceleration: 1.05,
  friction: 0.95,
  gravity: 2.5,
  particles: 100,
  traceLength: 1,
  traceSpeed: 15,
  explosion: 2,
  intensity: 30,
  flickering: 50,
  lineStyle: "round",
  hue: {
    min: 0,
    max: 360,
  },
  delay: {
    min: 30,
    max: 50,
  },
  rocketsPoint: {
    min: 50,
    max: 50,
  },
  lineWidth: {
    explosion: {
      min: 1,
      max: 5,
    },
    trace: {
      min: 1,
      max: 1,
    },
  },
  brightness: {
    min: 50,
    max: 80,
  },
  decay: {
    min: 0.005,
    max: 0.035,
  },
  mouse: {
    click: true,
    move: false,
    max: 1,
  },
};

function PlayerView() {
  const navigate: NavigateFunction = useNavigate();

  const dispatch = useAppDispatch();

  const cardsStructure: player.PlayerNumber[][][] = useAppSelector(
    player.selectCardsStructure
  );

  const winnerMode: player.WinnerMode = useAppSelector(player.selectWinnerMode);

  const [cardsContainerRef, { height, width }] = useElementSize<HTMLElement>();
  const layout = getCardsLayout(cardsStructure.length, width, height);

  const cardsStyle = {
    "--box-height": `${layout.boxHeight}px`,
    "--box-width": `${layout.boxWidth}px`,
    "--circle-size": `${Math.min(layout.boxHeight, layout.boxWidth)}px`,
    "--number-size": `${layout.fontSize}px`,
    gap: CARDS_GAP,
    gridTemplateColumns: `repeat(${layout.columns}, max-content)`,
  } as React.CSSProperties;

  useEffect(() => {
    cardsStructure[0][0].length || navigate("/", { replace: true });
  }, [cardsStructure, navigate]);

  const handleRestartModalOpen = (): void => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    dispatch(modal.open("restart"));
  };

  const handleSaveModalOpen = (): void => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    dispatch(modal.open("save"));
  };

  const handleSetIsTombola = (): { type: "player/setIsTombola" } =>
    dispatch(player.setIsTombola());

  const handleSetIsNotTombola = (): void => {
    winnerMode.winningNumber &&
      dispatch(player.setNumberStateUnchecked(winnerMode.winningNumber));
  };

  return (
    <PlayerViewComponent
      cardsContainerRef={cardsContainerRef}
      cardsStructure={cardsStructure}
      cardsStyle={cardsStyle}
      fireworksOptions={fireworksOptions}
      isMotionReduced={isMotionReduced}
      onRestartClick={handleRestartModalOpen}
      onSaveClick={handleSaveModalOpen}
      setIsTombola={handleSetIsTombola}
      setIsNotTombola={handleSetIsNotTombola}
      winnerMode={winnerMode}
    />
  );
}

export default PlayerView;
