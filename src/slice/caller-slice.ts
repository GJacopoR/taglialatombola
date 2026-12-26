import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { numbers } from "../assets/smorfia.json";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Prize } from "../assets/prizes";

export interface TombolaNumber {
  number: number;
  pronunciation: string;
  smorfia_meaning: string;
  it_meaning: string;
  en_meaning: string;
  es_meaning: string;
  ja_meaning: string;
}

export type TombolaNumberTypes = keyof TombolaNumber;

// seconds between a number and the next one, the shortest leaves the time to hear the whole call
export const AUTO_MODE_INTERVALS: number[] = [10, 15, 20];

export interface CallerSlice {
  assignedPrizes: Prize[];
  autoModeInterval: number;
  history: TombolaNumber[];
  isAutoMode: boolean;
  isCalledElsewhere: boolean;
  isCallerGameOngoing: boolean;
  isSmorfiaMode: boolean;
  repository: TombolaNumber[];
}

// what is kept between a session and the other, and shared among the windows
export type SavedCaller = Omit<
  CallerSlice,
  "autoModeInterval" | "isAutoMode" | "isCalledElsewhere"
>;

const repository: TombolaNumber[] = [...Object.values(numbers)];

const initialState: CallerSlice = {
  assignedPrizes: [],
  autoModeInterval: AUTO_MODE_INTERVALS[0],
  history: [],
  isAutoMode: false,
  isCalledElsewhere: false,
  isCallerGameOngoing: false,
  isSmorfiaMode: true,
  repository: repository,
};

export const callerSlice = createSlice({
  name: "caller",
  initialState,
  reducers: {
    extract: (state) => {
      if (!state.repository.length) return;

      const position = Math.floor(Math.random() * state.repository.length);
      const extracted: TombolaNumber = state.repository.splice(position, 1)[0];
      state.history.push(extracted);
      state.isCalledElsewhere = false;
      state.isCallerGameOngoing = true;
    },

    restart: (state) => {
      state.assignedPrizes = [];
      state.repository = repository;
      state.history = [];
      state.isAutoMode = false;
      state.isCallerGameOngoing = false;
    },

    setAutoModeInterval: (state, action: PayloadAction<number>) => {
      state.autoModeInterval = action.payload;
    },

    setIsAutoMode: (state, action: PayloadAction<boolean>) => {
      state.isAutoMode = action.payload;
    },

    switchIsSmorfiaMode: (state) => {
      state.isSmorfiaMode = !state.isSmorfiaMode;
    },

    // the game went on in another window, for example the one with the buttons while this is on the television
    sync: (state, action: PayloadAction<SavedCaller>) => ({
      ...state,
      ...action.payload,
      isCalledElsewhere: true,
    }),

    switchPrize: (state, action: PayloadAction<Prize>) => {
      state.assignedPrizes = state.assignedPrizes.includes(action.payload)
        ? state.assignedPrizes.filter((prize) => prize !== action.payload)
        : [...state.assignedPrizes, action.payload];
    },
  },
});

export const {
  extract,
  restart,
  setAutoModeInterval,
  setIsAutoMode,
  switchIsSmorfiaMode,
  switchPrize,
  sync,
} = callerSlice.actions;

export const selectAssignedPrizes = (state: RootState) => state.caller.assignedPrizes;

export const selectAutoModeInterval = (state: RootState) => state.caller.autoModeInterval;

export const selectHistory = (state: RootState) => state.caller.history;

export const selectIsAutoMode = (state: RootState) => state.caller.isAutoMode;

export const selectIsCalledElsewhere = (state: RootState) => state.caller.isCalledElsewhere;

export const selectIsCallerGameOngoing = (state: RootState) => state.caller.isCallerGameOngoing;

export const selectIsSmorfiaMode = (state: RootState) => state.caller.isSmorfiaMode;

export const selectRepository = (state: RootState) => state.caller.repository;

export default callerSlice.reducer;
