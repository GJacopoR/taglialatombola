import { describe, expect, it } from "vitest";
import reducer, { extract, restart } from "./caller-slice";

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
