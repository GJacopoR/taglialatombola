import { createSlice } from '@reduxjs/toolkit'
import { RootState } from '../store'
import type { PayloadAction } from '@reduxjs/toolkit'

export type BodySelectionContent = 'options' | 'new'

export type ModalName = 'cards' | 'restart' | 'save' | 'verify'

export interface ModalSlice {
  bodySelectionContent: BodySelectionContent,
  openModal: ModalName | null,
}

const initialState: ModalSlice = {
  bodySelectionContent: 'options',
  openModal: null,
}

export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    setBodySelectionContent: (state, action: PayloadAction<BodySelectionContent>) => {
      state.bodySelectionContent = action.payload
    },
    open: (state, action: PayloadAction<ModalName>) => {
      state.openModal = action.payload
      state.bodySelectionContent = 'options'
    },
    close: (state) => {
      state.openModal = null
    },
  },
})

export const { setBodySelectionContent, open, close } = modalSlice.actions

export const selectBodySelectionContent = (state: RootState) => state.modal.bodySelectionContent;

export const selectOpenModal = (state: RootState) => state.modal.openModal

export default modalSlice.reducer
