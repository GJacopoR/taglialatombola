import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'
import { CodedCards, createCards } from '../assets/card-codes'

export interface PlayerNumber {
    checked: boolean,
    column: number,
    value: number,
}

export interface WinnerMode {
    isTombola?: boolean,
    isWinnerMode: boolean,
    winningCard?: number,
    winningNumber?: number
}

export interface PlayerSlice {
    cardsCodes: string[]
    cardsStructure: PlayerNumber[][][]
    isPlayerGameOngoing: boolean,
    winnerMode: WinnerMode
}

const initialState: PlayerSlice = {
    cardsCodes: [],
    cardsStructure: [[[]]],
    isPlayerGameOngoing: false,
    winnerMode: { isWinnerMode: false }
}

export const playerSlice = createSlice({
    name: 'player',
    initialState,
    reducers: {
        setRandomNumbers: (state, action: PayloadAction<number>) => {
            const { cards, codes } = createCards(action.payload)

            state.cardsCodes = codes
            state.cardsStructure = cards
            state.isPlayerGameOngoing = true
        },

        setSavedNumbers: (state, action: PayloadAction<CodedCards>) => {
            state.cardsCodes = action.payload.codes
            state.cardsStructure = action.payload.cards
            state.isPlayerGameOngoing = true
        },

        setNumberStateChecked: (state, action: PayloadAction<number>) => {
            for (let i = 0; i < state.cardsStructure.length; i++) {
                for (let j = 0; j < state.cardsStructure[i].length; j++) {
                    for (let k = 0; k < state.cardsStructure[i][j].length; k++) {
                        if (state.cardsStructure[i][j][k].value === action.payload) {
                            state.cardsStructure[i][j][k].checked = true;
                        }
                    }

                }
                if (state.cardsStructure[i].flat().filter(number => number.checked === true).length === 15) {
                    state.winnerMode = { isWinnerMode: true, winningCard: i, winningNumber: action.payload }
                }
            }
        },

        setNumberStateUnchecked: (state, action: PayloadAction<number>) => {
            for (let i = 0; i < state.cardsStructure.length; i++) {
                for (let j = 0; j < state.cardsStructure[i].length; j++) {
                    for (let k = 0; k < state.cardsStructure[i][j].length; k++) {
                        if (state.cardsStructure[i][j][k].value === action.payload) {
                            state.cardsStructure[i][j][k].checked = false;
                        }
                    }
                }
            }
            state.winnerMode = { isWinnerMode: false }
        },

        resetCardsStates: (state) => {
            for (let i = 0; i < state.cardsStructure.length; i++) {
                for (let j = 0; j < state.cardsStructure[i].length; j++) {
                    for (let k = 0; k < state.cardsStructure[i][j].length; k++) {
                        state.cardsStructure[i][j][k].checked = false
                    }
                }
            }
            state.winnerMode = { isWinnerMode: false }
        },

        setEndGame: (state) => {
            state.cardsCodes = []
            state.cardsStructure = [[[]]]
            state.isPlayerGameOngoing = false
            state.winnerMode = { isWinnerMode: false }
        },

        setIsTombola: (state) => {
            state.winnerMode.isTombola = true;
        }
    },
})

export const { setRandomNumbers, setSavedNumbers, setNumberStateChecked, setNumberStateUnchecked, resetCardsStates, setEndGame, setIsTombola } = playerSlice.actions

export const selectCardsCodes = (state: RootState) => state.player.cardsCodes;

export const selectCardsStructure = (state: RootState) => state.player.cardsStructure;

export const selectIsPlayerGameOngoing = (state: RootState) => state.player.isPlayerGameOngoing;

export const selectWinnerMode = (state: RootState) => state.player.winnerMode;

export default playerSlice.reducer
