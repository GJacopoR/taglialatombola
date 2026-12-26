import type { CallerSlice, SavedCaller } from "../slice/caller-slice";
import type { PlayerSlice } from "../slice/player-slice";
import { CodedCards, getValidCodes } from "./card-codes";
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

export const savePlayer = ({
  cardsCodes,
  cardsStructure,
  isPlayerGameOngoing,
  winnerMode,
}: PlayerSlice): void =>
  setStoredValue(
    STORAGE_KEYS.player,
    isPlayerGameOngoing ? { cardsCodes, cardsStructure, isPlayerGameOngoing, winnerMode } : null
  );

export const loadPlayer = (): PlayerSlice | undefined => {
  const saved: unknown = getStoredValue(STORAGE_KEYS.player);

  if (!isObject(saved) || !areCardsValid(saved.cardsStructure)) return undefined;

  return {
    cardsCodes: getValidCodes(saved.cardsStructure, saved.cardsCodes),
    cardsStructure: saved.cardsStructure,
    isPlayerGameOngoing: true,
    winnerMode:
      isObject(saved.winnerMode) && typeof saved.winnerMode.isWinnerMode === "boolean"
        ? (saved.winnerMode as unknown as PlayerSlice["winnerMode"])
        : { isWinnerMode: false },
  };
};

export const saveCards = (codedCards: CodedCards): void =>
  setStoredValue(STORAGE_KEYS.cards, codedCards);

export const loadCards = (): CodedCards | undefined => {
  const saved: unknown = getStoredValue(STORAGE_KEYS.cards);

  // before the codes only the cards were saved
  const cards: unknown = isObject(saved) && "cards" in saved ? saved.cards : saved;
  const codes: unknown = isObject(saved) && "codes" in saved ? saved.codes : undefined;

  return areCardsValid(cards) ? { cards, codes: getValidCodes(cards, codes) } : undefined;
};
