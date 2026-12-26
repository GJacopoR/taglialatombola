import { describe, expect, it } from "vitest";
import reducer, { extract, restart, setIsAutoMode, sync } from "./caller-slice";

const initialState = reducer(undefined, { type: "init" });

describe("extract", () => {
  it("calls a new number at every click, until all the ninety numbers are out", () => {
    for (let game = 0; game < 100; game++) {
      let state = initialState;

      for (let call = 1; call <= 90; call++) {
        state = reducer(state, extract());
        expect(state.history).toHaveLength(call);
      }

      expect(new Set(state.history.map((number) => number.number)).size).toBe(90);
      expect(state.repository).toHaveLength(0);
      expect(reducer(state, extract())).toEqual(state);
    }
  });
});

describe("restart", () => {
  it("puts all the numbers back", () => {
    const state = reducer(reducer(initialState, extract()), restart());

    expect(state.history).toHaveLength(0);
    expect(state.repository).toHaveLength(90);
    expect(state.isCallerGameOngoing).toBe(false);
  });
});

describe("sync", () => {
  it("takes the game of the other window, without calling its numbers again", () => {
    const { assignedPrizes, history, isCallerGameOngoing, isSmorfiaMode, repository } = reducer(
      initialState,
      extract()
    );

    const autoState = reducer(initialState, setIsAutoMode(true));
    const syncedState = reducer(
      autoState,
      sync({ assignedPrizes, history, isCallerGameOngoing, isSmorfiaMode, repository })
    );

    expect(syncedState.history).toEqual(history);
    expect(syncedState.isCalledElsewhere).toBe(true);
    // every window has its own auto mode, otherwise each number would be called twice
    expect(syncedState.isAutoMode).toBe(true);
    expect(reducer(syncedState, extract()).isCalledElsewhere).toBe(false);
  });
});
