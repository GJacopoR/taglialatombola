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

export interface CallerSlice {
  assignedPrizes: Prize[];
  history: TombolaNumber[];
  isCallerGameOngoing: boolean;
  isSmorfiaMode: boolean;
  repository: TombolaNumber[];
}

const repository: TombolaNumber[] = [...Object.values(numbers)];

const initialState: CallerSlice = {
  assignedPrizes: [],
  history: [],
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
      state.isCallerGameOngoing = true;
    },

    restart: (state) => {
      state.assignedPrizes = [];
      state.repository = repository;
      state.history = [];
      state.isCallerGameOngoing = false;
    },

    switchIsSmorfiaMode: (state) => {
      state.isSmorfiaMode = !state.isSmorfiaMode;
    },

    switchPrize: (state, action: PayloadAction<Prize>) => {
      state.assignedPrizes = state.assignedPrizes.includes(action.payload)
        ? state.assignedPrizes.filter((prize) => prize !== action.payload)
        : [...state.assignedPrizes, action.payload];
    },
  },
});

export const { extract, restart, switchIsSmorfiaMode, switchPrize } = callerSlice.actions;

export const selectAssignedPrizes = (state: RootState) => state.caller.assignedPrizes;

export const selectHistory = (state: RootState) => state.caller.history;

export const selectIsCallerGameOngoing = (state: RootState) => state.caller.isCallerGameOngoing;

export const selectIsSmorfiaMode = (state: RootState) => state.caller.isSmorfiaMode;

export const selectRepository = (state: RootState) => state.caller.repository;

export default callerSlice.reducer;
