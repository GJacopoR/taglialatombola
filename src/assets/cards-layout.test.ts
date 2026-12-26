import { describe, expect, it } from "vitest";
import { CARDS_GAP, getCardsLayout, MIN_BOX_HEIGHT } from "./cards-layout";

const PHONE = { height: 700, width: 358 };
const DESKTOP = { height: 760, width: 1376 };

describe("getCardsLayout", () => {
  it("puts all the cards in a single column on phones", () => {
    [1, 2, 3, 4, 5, 6].forEach((cardsNumber) => {
      expect(getCardsLayout(cardsNumber, PHONE.width, PHONE.height).columns).toBe(1);
    });
  });

  it("puts the cards side by side on large screens", () => {
    expect(getCardsLayout(1, DESKTOP.width, DESKTOP.height).columns).toBe(1);
    expect(getCardsLayout(6, DESKTOP.width, DESKTOP.height).columns).toBe(2);
  });

  it.each([1, 2, 3, 4, 5, 6])("never goes out of the screen with %i cards", (cardsNumber) => {
    [PHONE, DESKTOP].forEach(({ height, width }) => {
      const { boxHeight, boxWidth, columns } = getCardsLayout(cardsNumber, width, height);
      const rows = Math.ceil(cardsNumber / columns);

      expect(boxWidth * 9 * columns + CARDS_GAP * (columns - 1)).toBeLessThanOrEqual(width);
      expect(boxHeight * 3 * rows + CARDS_GAP * (rows - 1)).toBeLessThanOrEqual(height);
    });
  });

  it("keeps the boxes large enough to be touched when there's little space", () => {
    expect(getCardsLayout(6, 320, 300).boxHeight).toBe(MIN_BOX_HEIGHT);
  });
});
