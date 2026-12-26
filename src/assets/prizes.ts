import type { PlayerNumber } from "../slice/player-slice";
import { NUMBERS_PER_CARD } from "./card-generator";

export const PRIZES = ["ambo", "terno", "quaterna", "cinquina", "tombola"] as const;

export type Prize = (typeof PRIZES)[number];

export interface BestPrize {
  card: number;
  prize: Prize;
}

const countChecked = (numbers: PlayerNumber[]): number =>
  numbers.filter((number) => number.value && number.checked).length;

// Ambo, terno, quaterna and cinquina need two to five numbers on the same row, tombola needs the whole card
const getCardPrize = (card: PlayerNumber[][]): Prize | undefined =>
  countChecked(card.flat()) === NUMBERS_PER_CARD
    ? "tombola"
    : PRIZES[Math.max(...card.map(countChecked)) - 2];

export const getBestPrize = (cards: PlayerNumber[][][]): BestPrize | undefined =>
  cards.reduce<BestPrize | undefined>((best, currentCard, card) => {
    const prize = getCardPrize(currentCard);

    return prize && (!best || PRIZES.indexOf(prize) > PRIZES.indexOf(best.prize))
      ? { card, prize }
      : best;
  }, undefined);
