import { describe, expect, it } from "vitest";
import { createCards, formatCode, getCardFromCode, isCodeComplete } from "./card-codes";
import { createStrip } from "./card-generator";

const GAMES = 300;

describe("card codes", () => {
  it("always bring back the same card", () => {
    for (let game = 0; game < GAMES; game++) {
      const { cards, codes } = createCards(6);

      expect(codes.map(getCardFromCode)).toEqual(cards);
    }
  });

  it("can be written with or without the dash", () => {
    const { cards, codes } = createCards(1);

    expect(getCardFromCode(codes[0].replace("-", ""))).toEqual(cards[0]);
    expect(formatCode(codes[0].replace("-", ""))).toBe(codes[0]);
  });

  it("are refused when a digit is wrong", () => {
    const [code] = createCards(1).codes;

    [...code].forEach((digit, i) => {
      if (digit === "-") return;

      const wrongCodes = Array.from({ length: 9 }, (_, j) => (Number(digit) + j + 1) % 10).map(
        (wrongDigit) => code.substring(0, i) + wrongDigit + code.substring(i + 1)
      );

      expect(wrongCodes.map(getCardFromCode).filter(Boolean)).toHaveLength(0);
    });
  });

  it.each(["", "123", "abcdefg", "12345-6", "99999-99"])("are refused when they're like %j", (code) => {
    expect(getCardFromCode(code)).toBeUndefined();
  });

  // codes are printed on paper: if this test fails, the cards already printed can't be checked anymore
  it("give the same card in every version of the app", () => {
    const card = createStrip(48213)[3].map((row) => row.map((number) => number.value).join(" "));

    expect(getCardFromCode("48213-44")).toEqual(createStrip(48213)[3]);
    expect(card).toMatchInlineSnapshot(`
      [
        "0 0 24 34 41 0 60 70 0",
        "8 14 0 0 43 57 0 71 0",
        "0 17 25 0 0 0 62 75 88",
      ]
    `);
  });

  it("are complete only with all the digits", () => {
    expect(isCodeComplete("48213-4")).toBe(false);
    expect(isCodeComplete("48213-44")).toBe(true);
  });
});
