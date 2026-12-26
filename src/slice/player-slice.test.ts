import { describe, expect, it } from "vitest";
import reducer, {
  PlayerSlice,
  setIsTombola,
  setNumberStateChecked,
  setNumberStateUnchecked,
  setRandomNumbers,
} from "./player-slice";

const startGame = (cardsNumber: number): PlayerSlice =>
  reducer(undefined, setRandomNumbers(cardsNumber));

const getCardValues = (state: PlayerSlice, card: number): number[] =>
  state.cardsStructure[card]
    .flat()
    .map((number) => number.value)
    .filter(Boolean);

const checkCard = (state: PlayerSlice, card: number): PlayerSlice =>
  getCardValues(state, card).reduce(
    (current, value) => reducer(current, setNumberStateChecked(value)),
    state
  );

describe("tombola", () => {
  it("can be reached with every card", () => {
    for (let game = 0; game < 50; game++) {
      const state = startGame(6);

      for (let card = 0; card < 6; card++) {
        expect(checkCard(state, card).winnerMode).toMatchObject({
          isWinnerMode: true,
          winningCard: card,
        });
      }
    }
  });

  it("is not reached with a number still to check", () => {
    const state = startGame(1);
    const lastValue = getCardValues(state, 0)[14];

    expect(
      reducer(checkCard(state, 0), setNumberStateUnchecked(lastValue)).winnerMode.isWinnerMode
    ).toBe(false);
  });

  // wanted behavior: the game goes on after a tombola, so the question comes back at the next number
  it("is asked again when another number gets checked", () => {
    const winningState = reducer(checkCard(startGame(2), 0), setIsTombola());
    expect(winningState.winnerMode.isTombola).toBe(true);

    const nextState = reducer(
      winningState,
      setNumberStateChecked(getCardValues(winningState, 1)[0])
    );
    expect(nextState.winnerMode.isWinnerMode).toBe(true);
    expect(nextState.winnerMode.isTombola).toBeUndefined();
  });
});
