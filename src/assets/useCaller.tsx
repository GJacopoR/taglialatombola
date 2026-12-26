import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Languages, languageResources } from "src/i18n";
import * as caller from "../slice/caller-slice";
import * as modal from "../slice/modal-slice";
import { useAppDispatch, useAppSelector } from "../slice/hooks";
import { loadVoices, speak, stopSpeaking } from "./speech-helpers";
import { useIsFirstRender } from "./useIsFirstRender";
import { useWakeLock } from "./useWakeLock";

const SMORFIA_LANGUAGE = "it-IT";

// Everything that's needed to call the numbers, shared by the caller page and the television one
export const useCaller = () => {
  const { i18n } = useTranslation();

  const dispatch = useAppDispatch();
  const isFirstRender = useIsFirstRender();

  const autoModeInterval: number = useAppSelector(caller.selectAutoModeInterval);
  const history: caller.TombolaNumber[] = useAppSelector(caller.selectHistory);
  const isAutoMode: boolean = useAppSelector(caller.selectIsAutoMode);
  const isCalledElsewhere: boolean = useAppSelector(caller.selectIsCalledElsewhere);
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

  // when two windows show the same game, only the one that called the number speaks
  useEffect(() => {
    if (lastTombolaNumber && !isFirstRender && !isCalledElsewhere) {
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

  useWakeLock();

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

  const handleAutoSwitch = (): void => {
    // the first number is called right away, without waiting
    isAutoMode || dispatch(caller.extract());
    dispatch(caller.setIsAutoMode(!isAutoMode));
  };

  return {
    areNumbersOver,
    autoModeInterval,
    handleAutoSwitch,
    handleExtract,
    handleRepeat,
    history,
    isAutoMode: isAutoMode && !areNumbersOver,
    isSmorfiaMode,
    lastMeaning,
    lastTombolaNumber,
  };
};
