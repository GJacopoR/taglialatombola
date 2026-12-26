import type { PlayerNumber } from "../slice/player-slice";
import { CARDS_PER_STRIP, createStrip } from "./card-generator";

// A code is made of the strip (five digits), the card in the strip (1-6) and a check digit: 48213-44
export const CODE_DIGITS = 7;

const STRIP_DIGITS = 5;
const STRIPS_NUMBER = 10 ** STRIP_DIGITS;

export interface CodedCards {
  cards: PlayerNumber[][][];
  codes: string[];
}

// Luhn, the same of credit cards: it finds out every wrong digit and almost every couple of swapped ones
const getCheckDigit = (digits: string): number => {
  const sum: number = [...digits].reverse().reduce((total, digit, i) => {
    const value: number = Number(digit) * (i % 2 === 0 ? 2 : 1);

    return total + (value > 9 ? value - 9 : value);
  }, 0);

  return (10 - (sum % 10)) % 10;
};

export const formatCode = (code: string): string => {
  const digits: string = code.replace(/\D/g, "").substring(0, CODE_DIGITS);

  return digits.length > STRIP_DIGITS
    ? `${digits.substring(0, STRIP_DIGITS)}-${digits.substring(STRIP_DIGITS)}`
    : digits;
};

const getCode = (stripNumber: number, card: number): string => {
  const digits: string = String(stripNumber).padStart(STRIP_DIGITS, "0") + (card + 1);

  return formatCode(digits + getCheckDigit(digits));
};

export const isCodeComplete = (code: string): boolean =>
  code.replace(/\D/g, "").length === CODE_DIGITS;

// Works without any connection, because the card is created again and not looked for
export const getCardFromCode = (code: string): PlayerNumber[][] | undefined => {
  const digits: string = code.replace(/\D/g, "");
  const card: number = Number(digits[STRIP_DIGITS]);

  return digits.length === CODE_DIGITS &&
    card >= 1 &&
    card <= CARDS_PER_STRIP &&
    getCheckDigit(digits.slice(0, -1)) === Number(digits.slice(-1))
    ? createStrip(Number(digits.substring(0, STRIP_DIGITS)))[card - 1]
    : undefined;
};

// The cards of a player come from the same strip, so they don't have numbers in common
export const createCards = (cardsNumber: number): CodedCards => {
  const stripNumber: number = Math.floor(Math.random() * STRIPS_NUMBER);
  const cards: PlayerNumber[][][] = createStrip(stripNumber).slice(0, cardsNumber);

  return { cards, codes: cards.map((_, i) => getCode(stripNumber, i)) };
};

const getValues = (card: PlayerNumber[][]): string =>
  card.flatMap((row) => row.map((number) => number.value)).join();

// Cards chosen by hand, or saved before the codes existed, simply don't have one
export const getValidCodes = (cards: PlayerNumber[][][], codes: unknown): string[] =>
  cards.map((card, i) => {
    const code: unknown = Array.isArray(codes) && codes[i];
    const codedCard = typeof code === "string" ? getCardFromCode(code) : undefined;

    return codedCard && getValues(codedCard) === getValues(card) ? (code as string) : "";
  });
