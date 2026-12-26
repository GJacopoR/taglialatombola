import type { CallerSlice, SavedCaller } from "../slice/caller-slice";
import type { PlayerNumber, PlayerSlice } from "../slice/player-slice";
import { areCardsValid } from "./card-generator";
import { Prize, PRIZES } from "./prizes";
import { numbers } from "./smorfia.json";
import { getStoredValue, setStoredValue, STORAGE_KEYS } from "./storage-helpers";

const allNumbers = Object.values(numbers);

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

// Only the called numbers are saved, their meanings always come from the smorfia
export const saveCaller = ({ assignedPrizes, history, isSmorfiaMode }: CallerSlice): void =>
  setStoredValue(STORAGE_KEYS.caller, {
    assignedPrizes,
    calledNumbers: history.map((tombolaNumber) => tombolaNumber.number),
    isSmorfiaMode,
  });

export const loadCaller = (): SavedCaller | undefined => {
  const saved: unknown = getStoredValue(STORAGE_KEYS.caller);

  if (!isObject(saved) || !Array.isArray(saved.calledNumbers)) return undefined;

  const calledNumbers: unknown[] = [...new Set(saved.calledNumbers)];
  const history = calledNumbers.flatMap(
    (called) => allNumbers.find(({ number }) => number === called) || []
  );

  return {
    assignedPrizes: Array.isArray(saved.assignedPrizes)
      ? PRIZES.filter((prize: Prize) => (saved.assignedPrizes as unknown[]).includes(prize))
      : [],
    history,
    isCallerGameOngoing: history.length > 0,
    isSmorfiaMode: saved.isSmorfiaMode !== false,
    repository: allNumbers.filter(({ number }) => !calledNumbers.includes(number)),
  };
};

export const savePlayer = ({ cardsStructure, isPlayerGameOngoing, winnerMode }: PlayerSlice): void =>
  setStoredValue(
    STORAGE_KEYS.player,
    isPlayerGameOngoing ? { cardsStructure, isPlayerGameOngoing, winnerMode } : null
  );

export const loadPlayer = (): PlayerSlice | undefined => {
  const saved: unknown = getStoredValue(STORAGE_KEYS.player);

  if (!isObject(saved) || !areCardsValid(saved.cardsStructure)) return undefined;

  return {
    cardsStructure: saved.cardsStructure,
    isPlayerGameOngoing: true,
    winnerMode:
      isObject(saved.winnerMode) && typeof saved.winnerMode.isWinnerMode === "boolean"
        ? (saved.winnerMode as unknown as PlayerSlice["winnerMode"])
        : { isWinnerMode: false },
  };
};

export const saveCards = (cards: PlayerNumber[][][]): void =>
  setStoredValue(STORAGE_KEYS.cards, cards);

export const loadCards = (): PlayerNumber[][][] | undefined => {
  const cards: unknown = getStoredValue(STORAGE_KEYS.cards);

  return areCardsValid(cards) ? cards : undefined;
};
