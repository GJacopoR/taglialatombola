export const STORAGE_KEYS = {
  caller: "taglialatombola-caller",
  cards: "taglialatombola-cards",
  language: "taglialatombola-language",
  player: "taglialatombola-player",
};

// localStorage can be unavailable (private browsing, full memory) or contain something unreadable: in those cases the game simply goes on without it
export const getStoredValue = (key: string): unknown => {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
};

export const setStoredValue = (key: string, value: unknown): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.warn(`Unable to save ${key}`);
  }
};
