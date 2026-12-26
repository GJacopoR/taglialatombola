import CallerViewComponent from "./caller-view";
import * as caller from "../../slice/caller-slice";
import * as modal from "../../slice/modal-slice";
import { useAppDispatch } from "../../slice/hooks";
import { callerCards } from "../../assets/caller-cards";
import { useCaller } from "../../assets/useCaller";
import { enterFullScreen } from "../../assets/full-screen";
import { NavigateFunction, useNavigate } from "react-router-dom";

function CallerView() {
  const dispatch = useAppDispatch();
  const navigate: NavigateFunction = useNavigate();

  const {
    areNumbersOver,
    autoModeInterval,
    handleAutoSwitch,
    handleExtract,
    handleRepeat,
    history,
    isAutoMode,
    isSmorfiaMode,
    lastMeaning,
  } = useCaller();

  const handleAutoIntervalChange = (seconds: number): void => {
    dispatch(caller.setAutoModeInterval(seconds));
  };

  const handleModalOpen = (): void => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    dispatch(modal.open("restart"));
  };

  const handleSmorfiaSwitch = (): void => {
    dispatch(caller.switchIsSmorfiaMode());
  };

  const handleTvClick = (): void => {
    enterFullScreen();
    navigate("/tv");
  };

  const handleVerifyClick = (): void => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    dispatch(modal.open("verify"));
  };

  return (
    <CallerViewComponent
      areNumbersOver={areNumbersOver}
      autoModeInterval={autoModeInterval}
      autoModeIntervals={caller.AUTO_MODE_INTERVALS}
      callerCards={callerCards}
      history={history}
      isAutoMode={isAutoMode}
      isSmorfiaMode={isSmorfiaMode}
      lastMeaning={lastMeaning}
      onAutoIntervalChange={handleAutoIntervalChange}
      onAutoSwitchClick={handleAutoSwitch}
      onCallClick={handleExtract}
      onRepeatClick={handleRepeat}
      onRestartClick={handleModalOpen}
      onSmorfiaSwitchClick={handleSmorfiaSwitch}
      onTvClick={handleTvClick}
      onVerifyClick={handleVerifyClick}
    />
  );
}

export default CallerView;
