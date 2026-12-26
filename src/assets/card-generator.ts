import type { PlayerNumber } from "../slice/player-slice";
import { shuffle } from "./array-helpers";

export const CARDS_PER_STRIP = 6;
export const COLUMNS_PER_CARD = 9;
export const ROWS_PER_CARD = 3;
export const NUMBERS_PER_CARD = 15;
export const NUMBERS_PER_ROW = 5;

const FIRST_NUMBER = 1;
const LAST_NUMBER = 90;

// 1-9 in the first column, 10-19 in the second one... 80-90 in the last one
export const getColumn = (number: number): number =>
  number === LAST_NUMBER ? COLUMNS_PER_CARD : Math.floor(number / 10) + 1;

export const getNumbersOfColumn = (column: number): number[] =>
  Array.from({ length: LAST_NUMBER }, (_, i) => i + FIRST_NUMBER).filter(
    (number) => getColumn(number) === column
  );

// For each card of a strip, tells how many numbers go in each column: at least one, at most three, fifteen in total.
// Every column has to be used up by the six cards, so when a column would have too many numbers for the cards left, those numbers are assigned first.
const createColumnsCounts = (): number[][] => {
  const remainings: number[] = Array.from(
    { length: COLUMNS_PER_CARD },
    (_, i) => getNumbersOfColumn(i + 1).length - CARDS_PER_STRIP
  );

  return Array.from({ length: CARDS_PER_STRIP }, (_, cardIndex) => {
    const cardsLeft: number = CARDS_PER_STRIP - 1 - cardIndex;
    const counts: number[] = Array(COLUMNS_PER_CARD).fill(1);

    const addNumber = (column: number): void => {
      counts[column]++;
      remainings[column]--;
    };

    remainings.forEach((_, column) => {
      while (remainings[column] > cardsLeft * (ROWS_PER_CARD - 1)) {
        addNumber(column);
      }
    });

    while (counts.reduce((sum, count) => sum + count, 0) < NUMBERS_PER_CARD) {
      const availableColumns: number[] = counts
        .map((_, column) => column)
        .filter((column) => remainings[column] > 0 && counts[column] < ROWS_PER_CARD);

      addNumber(availableColumns[Math.floor(Math.random() * availableColumns.length)]);
    }

    return counts;
  });
};

// Puts fifteen numbers in three rows of five, each one in its own column and growing from top to bottom
export const getCardStructure = (numbers: number[]): PlayerNumber[][] => {
  const card: PlayerNumber[][] = Array.from({ length: ROWS_PER_CARD }, () =>
    Array.from({ length: COLUMNS_PER_CARD }, (_, i) => ({
      checked: false,
      column: i + 1,
      value: 0,
    }))
  );

  const columns: number[] = shuffle(Array.from({ length: COLUMNS_PER_CARD }, (_, i) => i + 1));
  const rows: number[] = shuffle(Array.from({ length: ROWS_PER_CARD }, (_, i) => i));

  // going on with the same turn from a column to the next one, every row ends up with five numbers
  let turn = 0;

  columns.forEach((column) => {
    const columnNumbers: number[] = numbers
      .filter((number) => getColumn(number) === column)
      .sort((a, b) => a - b);

    const columnRows: number[] = columnNumbers
      .map(() => rows[turn++ % ROWS_PER_CARD])
      .sort((a, b) => a - b);

    columnNumbers.forEach((number, i) => {
      card[columnRows[i]][column - 1].value = number;
    });
  });

  return card;
};

// A whole strip uses all the ninety numbers without repeating them, we create it and then take only the cards we need
export const createCards = (cardsNumber: number): PlayerNumber[][][] => {
  const repository: number[][] = Array.from({ length: COLUMNS_PER_CARD }, (_, i) =>
    shuffle(getNumbersOfColumn(i + 1))
  );

  return shuffle(createColumnsCounts())
    .slice(0, cardsNumber)
    .map((counts) =>
      getCardStructure(counts.flatMap((count, column) => repository[column].splice(0, count)))
    );
};

// Used for everything that comes from outside the game: saved cards, saved games and cards chosen by hand
export const isCardValid = (card: unknown): card is PlayerNumber[][] =>
  Array.isArray(card) &&
  card.length === ROWS_PER_CARD &&
  card.every(
    (row) =>
      Array.isArray(row) &&
      row.length === COLUMNS_PER_CARD &&
      row.every(
        (number, i) =>
          typeof number?.value === "number" &&
          typeof number?.checked === "boolean" &&
          number.column === i + 1 &&
          (number.value === 0 || getNumbersOfColumn(i + 1).includes(number.value))
      ) &&
      row.filter((number) => number.value).length === NUMBERS_PER_ROW
  );

export const areCardsValid = (cards: unknown): cards is PlayerNumber[][][] =>
  Array.isArray(cards) &&
  cards.length > 0 &&
  cards.length <= CARDS_PER_STRIP &&
  cards.every(isCardValid);
