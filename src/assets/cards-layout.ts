import { COLUMNS_PER_CARD, ROWS_PER_CARD } from "./card-generator";

export interface CardsLayout {
  boxHeight: number;
  boxWidth: number;
  columns: number;
  fontSize: number;
}

export const CARDS_GAP = 8;

// under this height a box is hard to touch and to read: better to scroll the page
export const MIN_BOX_HEIGHT = 36;

const MAX_BOX_RATIO = 1.25;

const getLayout = (
  cardsNumber: number,
  columns: number,
  width: number,
  height: number
): CardsLayout => {
  const rows: number = Math.ceil(cardsNumber / columns);

  const boxWidth: number = (width - CARDS_GAP * (columns - 1)) / columns / COLUMNS_PER_CARD;
  const availableHeight: number = (height - CARDS_GAP * (rows - 1)) / rows / ROWS_PER_CARD;
  const boxHeight: number = Math.max(
    MIN_BOX_HEIGHT,
    Math.min(availableHeight, boxWidth * MAX_BOX_RATIO)
  );

  return {
    boxHeight: Math.floor(boxHeight),
    boxWidth: Math.floor(boxWidth),
    columns,
    // two digits take three quarters of the box, so that near numbers don't look like a single one
    fontSize: Math.floor(Math.min(boxWidth * 0.58, boxHeight * 0.7)),
  };
};

// Tries to put the cards side by side in every possible way and takes the one with the largest numbers
export const getCardsLayout = (cardsNumber: number, width: number, height: number): CardsLayout =>
  Array.from({ length: cardsNumber }, (_, i) =>
    getLayout(cardsNumber, i + 1, width, height)
  ).reduce((best, layout) => (layout.fontSize > best.fontSize ? layout : best));
