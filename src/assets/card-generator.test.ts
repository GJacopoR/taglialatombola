import { describe, expect, it } from "vitest";
import type { PlayerNumber } from "../slice/player-slice";
import {
  areCardsValid,
  getColumn,
  NUMBERS_PER_CARD,
  NUMBERS_PER_ROW,
} from "./card-generator";
import { createCards as createCodedCards } from "./card-codes";

const createCards = (cardsNumber: number) => createCodedCards(cardsNumber).cards;

const GAMES = 2000;

const areCardsFollowingRules = (cards: PlayerNumber[][][], cardsNumber: number): boolean => {
  const values = cards.flat(2).map((number) => number.value).filter(Boolean);

  return (
    cards.length === cardsNumber &&
    values.length === cardsNumber * NUMBERS_PER_CARD &&
    // no number is repeated among the cards
    new Set(values).size === values.length &&
    cards.every(
      (card) =>
        card.every((row) => row.filter((number) => number.value).length === NUMBERS_PER_ROW) &&
        card[0].every((_, i) => {
          const columnValues = card.map((row) => row[i].value).filter(Boolean);

          return (
            columnValues.length >= 1 &&
            columnValues.length <= 3 &&
            columnValues.every((value) => getColumn(value) === i + 1) &&
            columnValues.every((value, j) => !j || value > columnValues[j - 1])
          );
        })
    )
  );
};

describe("createCards", () => {
  it.each([1, 2, 3, 4, 5, 6])("creates %i cards following the rules of the Tombola", (cardsNumber) => {
    const wrongCards = Array.from({ length: GAMES }, () => createCards(cardsNumber)).find(
      (cards) => !areCardsFollowingRules(cards, cardsNumber)
    );

    expect(wrongCards).toBeUndefined();
  });

  it("uses all the ninety numbers when creating a whole strip", () => {
    const values = createCards(6)
      .flat(2)
      .map((number) => number.value)
      .filter(Boolean)
      .sort((a, b) => a - b);

    expect(values).toEqual(Array.from({ length: 90 }, (_, i) => i + 1));
  });
});

describe("areCardsValid", () => {
  it("accepts created cards, even after being saved", () => {
    expect(areCardsValid(JSON.parse(JSON.stringify(createCards(6))))).toBe(true);
  });

  it.each([null, {}, [], [[[]]], "cards", [[1, 2, 3]], [[[null]]]])("refuses %j", (cards) => {
    expect(areCardsValid(cards)).toBe(false);
  });

  it("refuses a card with a missing number", () => {
    const cards = createCards(1);
    const lostNumber = cards[0][0].find((number) => number.value);
    lostNumber && (lostNumber.value = 0);

    expect(areCardsValid(cards)).toBe(false);
  });
});
