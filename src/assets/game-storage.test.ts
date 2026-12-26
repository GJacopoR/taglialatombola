import { beforeEach, describe, expect, it, vi } from "vitest";
import caller, { extract, switchPrize } from "../slice/caller-slice";
import player, { setNumberStateChecked, setRandomNumbers } from "../slice/player-slice";
import { loadCaller, loadCards, loadPlayer, saveCaller, saveCards, savePlayer } from "./game-storage";
import { STORAGE_KEYS } from "./storage-helpers";

const storage = new Map<string, string>();

beforeEach(() => {
  storage.clear();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
});

describe("saved games", () => {
  it("brings back the game of the caller", () => {
    let state = caller(undefined, extract());
    state = caller(caller(state, extract()), switchPrize("ambo"));
    saveCaller(state);

    const loaded = loadCaller();

    expect(loaded?.history).toEqual(state.history);
    expect(loaded?.assignedPrizes).toEqual(["ambo"]);
    expect(loaded?.isCallerGameOngoing).toBe(true);
    expect(loaded?.repository.map(({ number }) => number).sort()).toEqual(
      state.repository.map(({ number }) => number).sort()
    );
  });

  it("brings back the cards of the player with the checked numbers", () => {
    const state = player(undefined, setRandomNumbers(6));
    const value = state.cardsStructure.flat(2).find((number) => number.value)!.value;
    const checkedState = player(state, setNumberStateChecked(value));
    savePlayer(checkedState);

    expect(loadPlayer()).toEqual(checkedState);
  });

  it("forgets the ended game of the player", () => {
    savePlayer(player(undefined, { type: "init" }));

    expect(loadPlayer()).toBeUndefined();
  });

  it.each(["not a json", "null", "{}", '{"rotto":true}', "[[[]]]", '{"calledNumbers":1}'])(
    "starts from scratch when it finds %s",
    (saved) => {
      Object.values(STORAGE_KEYS).forEach((key) => storage.set(key, saved));

      expect(loadCaller()).toBeUndefined();
      expect(loadPlayer()).toBeUndefined();
      expect(loadCards()).toBeUndefined();
    }
  );

  it("ignores wrong or repeated numbers", () => {
    storage.set(STORAGE_KEYS.caller, '{"calledNumbers":[5,5,91,"7",12]}');

    expect(loadCaller()?.history.map(({ number }) => number)).toEqual([5, 12]);
    expect(loadCaller()?.repository).toHaveLength(88);
  });
});

describe("saved cards", () => {
  const { cardsCodes: codes, cardsStructure: cards } = player(undefined, setRandomNumbers(3));

  it("are the same after loading them", () => {
    saveCards({ cards, codes });

    expect(loadCards()).toEqual({ cards, codes });
  });

  it("can still be loaded when they were saved without codes", () => {
    storage.set(STORAGE_KEYS.cards, JSON.stringify(cards));

    expect(loadCards()).toEqual({ cards, codes: ["", "", ""] });
  });

  it("lose the codes that belong to other cards", () => {
    saveCards({ cards, codes: [codes[1], codes[1], "00000-00"] });

    expect(loadCards()?.codes).toEqual(["", codes[1], ""]);
  });
});
