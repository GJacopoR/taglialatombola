import CallerViewComponent from "./caller-view";
import * as caller from "../../slice/caller-slice";
import * as modal from "../../slice/modal-slice";
import { useAppDispatch, useAppSelector } from "../../slice/hooks";
import { useEffect, useState } from "react";
import { useIsFirstRender } from "../../assets/useIsFirstRender";
import { useTranslation } from "react-i18next";
import { Languages, languageResources } from "src/i18n";
import { loadVoices, speak, stopSpeaking } from "../../assets/speech-helpers";

const SMORFIA_LANGUAGE = "it-IT";

// seconds between a number and the next one, the shortest leaves the time to hear the whole call
const AUTO_MODE_INTERVALS: number[] = [10, 15, 20];

const callerCards = [
  [1, 2, 3, 4, 5, 11, 12, 13, 14, 15, 21, 22, 23, 24, 25],
  [6, 7, 8, 9, 10, 16, 17, 18, 19, 20, 26, 27, 28, 29, 30],
  [31, 32, 33, 34, 35, 41, 42, 43, 44, 45, 51, 52, 53, 54, 55],
  [36, 37, 38, 39, 40, 46, 47, 48, 49, 50, 56, 57, 58, 59, 60],
  [61, 62, 63, 64, 65, 71, 72, 73, 74, 75, 81, 82, 83, 84, 85],
  [66, 67, 68, 69, 70, 76, 77, 78, 79, 80, 86, 87, 88, 89, 90],
];

function CallerView() {
  const { i18n } = useTranslation();

  const dispatch = useAppDispatch();
  const isFirstRender = useIsFirstRender();

  const [autoModeInterval, setAutoModeInterval] = useState<number>(AUTO_MODE_INTERVALS[0]);
  const [isAutoMode, setIsAutoMode] = useState<boolean>(false);

  const history: caller.TombolaNumber[] = useAppSelector(caller.selectHistory);
  const isModalOpen: boolean = useAppSelector(modal.selectOpenModal) !== null;
  const isSmorfiaMode: boolean = useAppSelector(caller.selectIsSmorfiaMode);
  const repository: caller.TombolaNumber[] = useAppSelector(caller.selectRepository);

  const areNumbersOver: boolean = !repository.length;
  const lastTombolaNumber: caller.TombolaNumber | undefined = history[history.length - 1];

  const currentLanguage: Languages = i18n.language as Languages;
  const localizedISOcode: string = languageResources[currentLanguage].ISOcode;

  const lastMeaning: string | undefined = lastTombolaNumber?.[`${currentLanguage}_meaning`];

  const callNumber = (number: string, smorfia?: string, meaning?: string): void => {
    speak([
      { ISOcode: localizedISOcode, text: number },
      ...(smorfia && meaning
        ? [
            { ISOcode: SMORFIA_LANGUAGE, text: smorfia },
            { ISOcode: localizedISOcode, text: meaning },
          ]
        : []),
    ]);
  };

  useEffect(() => {
    if (lastTombolaNumber && !isFirstRender) {
      const baseNumberString: string = String(lastTombolaNumber.number);

      const smorfiaString: string = `${
        currentLanguage === "it" ? lastTombolaNumber.pronunciation + ", " : ""
      }${lastTombolaNumber.smorfia_meaning}`;

      isSmorfiaMode
        ? callNumber(baseNumberString, smorfiaString, lastMeaning)
        : callNumber(baseNumberString);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [history]);

  // leaving the page, the voice stops too
  useEffect(() => {
    loadVoices();

    return stopSpeaking;
  }, []);

  // every new number restarts the wait, even when it has been called by hand
  useEffect(() => {
    if (!isAutoMode || isModalOpen || areNumbersOver) return;

    const timeout = setTimeout(() => dispatch(caller.extract()), autoModeInterval * 1000);

    return () => clearTimeout(timeout);
  }, [areNumbersOver, autoModeInterval, dispatch, history, isAutoMode, isModalOpen]);

  const handleExtract = (): void => {
    dispatch(caller.extract());
  };

  const handleRepeat = (): void => {
    if (!lastTombolaNumber) return;

    const baseNumberString: string =
      lastTombolaNumber.number <= 9
        ? String(lastTombolaNumber.number)
        : `${lastTombolaNumber.number}, ${String(lastTombolaNumber.number)[0]}, ${
            String(lastTombolaNumber.number)[1]
          }`;

    // who asks to repeat always gets the smorfia too, even when its mode is off
    callNumber(baseNumberString, lastTombolaNumber.smorfia_meaning, lastMeaning);
  };

  const handleModalOpen = (): void => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    dispatch(modal.open("restart"));
  };

  const handleSmorfiaSwitch = (): void => {
    dispatch(caller.switchIsSmorfiaMode());
  };

  const handleAutoSwitch = (): void => {
    // the first number is called right away, without waiting
    isAutoMode || dispatch(caller.extract());
    setIsAutoMode(!isAutoMode);
  };

  return (
    <CallerViewComponent
      areNumbersOver={areNumbersOver}
      autoModeInterval={autoModeInterval}
      autoModeIntervals={AUTO_MODE_INTERVALS}
      callerCards={callerCards}
      history={history}
      isAutoMode={isAutoMode && !areNumbersOver}
      isSmorfiaMode={isSmorfiaMode}
      lastMeaning={lastMeaning}
      onAutoIntervalChange={setAutoModeInterval}
      onAutoSwitchClick={handleAutoSwitch}
      onCallClick={handleExtract}
      onRepeatClick={handleRepeat}
      onRestartClick={handleModalOpen}
      onSmorfiaSwitchClick={handleSmorfiaSwitch}
    />
  );
}

export default CallerView;
