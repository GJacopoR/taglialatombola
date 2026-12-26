import { describe, expect, it } from "vitest";
import { createCards as createCodedCards } from "./card-codes";
import { getBestPrize } from "./prizes";

const createCards = (cardsNumber: number) => createCodedCards(cardsNumber).cards;

const createCheckedCards = (cardsNumber: number, card: number, row: number, checked: number) => {
  const cards = createCards(cardsNumber);

  cards[card][row]
    .filter((number) => number.value)
    .slice(0, checked)
    .forEach((number) => (number.checked = true));

  return cards;
};

describe("getBestPrize", () => {
  it.each([
    [0, undefined],
    [1, undefined],
    [2, "ambo"],
    [3, "terno"],
    [4, "quaterna"],
    [5, "cinquina"],
  ])("with %i numbers on the same row gives %s", (checked, prize) => {
    expect(getBestPrize(createCheckedCards(1, 0, 1, checked))?.prize).toBe(prize);
  });

  it("doesn't sum numbers of different rows", () => {
    const cards = createCards(1);
    cards[0].forEach((row) => (row.find((number) => number.value)!.checked = true));

    expect(getBestPrize(cards)).toBeUndefined();
  });

  it("tells which card has the best prize", () => {
    expect(getBestPrize(createCheckedCards(3, 2, 0, 3))).toEqual({ card: 2, prize: "terno" });
  });

  it("gives tombola when the whole card is checked", () => {
    const cards = createCards(1);
    cards.flat(2).forEach((number) => (number.checked = number.value > 0));

    expect(getBestPrize(cards)?.prize).toBe("tombola");
  });
});
