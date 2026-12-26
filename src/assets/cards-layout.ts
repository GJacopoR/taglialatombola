import { COLUMNS_PER_CARD, ROWS_PER_CARD } from "./card-generator";

export interface CardsLayout {
  boxHeight: number;
  boxWidth: number;
  columns: number;
  fontSize: number;
  gap: number;
}

export const CARDS_GAP = 8;

// when the boxes get low the space between the cards goes to them
export const TIGHT_CARDS_GAP = 4;
const LOW_BOX_HEIGHT = 36;

const MAX_BOX_RATIO = 1.25;

const getLayout = (
  cardsNumber: number,
  columns: number,
  width: number,
  height: number
): CardsLayout => {
  const rows: number = Math.ceil(cardsNumber / columns);

  const getAvailableHeight = (gap: number): number =>
    (height - gap * (rows - 1)) / rows / ROWS_PER_CARD;

  const gap: number =
    getAvailableHeight(CARDS_GAP) < LOW_BOX_HEIGHT ? TIGHT_CARDS_GAP : CARDS_GAP;

  const boxWidth: number = (width - gap * (columns - 1)) / columns / COLUMNS_PER_CARD;
  const boxHeight: number = Math.min(getAvailableHeight(gap), boxWidth * MAX_BOX_RATIO);

  return {
    boxHeight: Math.max(0, Math.floor(boxHeight)),
    boxWidth: Math.max(0, Math.floor(boxWidth)),
    columns,
    // two digits take three quarters of the box, so that near numbers don't look like a single one
    fontSize: Math.max(0, Math.floor(Math.min(boxWidth * 0.58, boxHeight * 0.8))),
    gap,
  };
};

// Tries to put the cards side by side in every possible way and takes the one with the largest numbers.
// All the cards must always be on the screen together: the boxes shrink, the page never scrolls
export const getCardsLayout = (cardsNumber: number, width: number, height: number): CardsLayout =>
  Array.from({ length: cardsNumber }, (_, i) =>
    getLayout(cardsNumber, i + 1, width, height)
  ).reduce((best, layout) => (layout.fontSize > best.fontSize ? layout : best));
