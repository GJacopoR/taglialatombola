import { describe, expect, it } from "vitest";
import { getCardsLayout, TIGHT_CARDS_GAP } from "./cards-layout";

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

  // the space left for the cards by the other elements, from the smallest phones to the TV
  it.each([
    ["small phone", 304, 330],
    ["small phone, horizontal", 552, 164],
    ["phone with the browser bars", 374, 540],
    ["phone", 374, 720],
    ["phone, horizontal", 828, 272],
    ["tablet", 752, 830],
    ["tablet, horizontal", 1008, 574],
    ["desktop", 1376, 760],
    ["low window", 1264, 352],
  ])("keeps all the cards on the screen together: %s", (_, width, height) => {
    [1, 2, 3, 4, 5, 6].forEach((cardsNumber) => {
      const { boxHeight, boxWidth, columns, fontSize, gap } = getCardsLayout(
        cardsNumber,
        width,
        height
      );
      const rows = Math.ceil(cardsNumber / columns);

      expect(boxWidth * 9 * columns + gap * (columns - 1)).toBeLessThanOrEqual(width);
      expect(boxHeight * 3 * rows + gap * (rows - 1)).toBeLessThanOrEqual(height);
      expect(fontSize).toBeGreaterThanOrEqual(12);
    });
  });

  it("gives the space between the cards to the boxes when these are low", () => {
    expect(getCardsLayout(6, 374, 540).gap).toBe(TIGHT_CARDS_GAP);
  });

  it("puts the cards side by side when the phone is held horizontally", () => {
    expect(getCardsLayout(6, 828, 272).columns).toBe(2);
  });
});
