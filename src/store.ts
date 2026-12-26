import { configureStore } from '@reduxjs/toolkit'
import callerReducer, { callerSlice } from './slice/caller-slice'
import playerReducer, { playerSlice } from './slice/player-slice'
import modalReducer from './slice/modal-slice'
import { loadCaller, loadPlayer, saveCaller, savePlayer } from './assets/game-storage'


export const store = configureStore({
  reducer: {
    caller: callerReducer,
    modal: modalReducer,
    player: playerReducer
  },
  preloadedState: {
    caller: loadCaller() || callerSlice.getInitialState(),
    player: loadPlayer() || playerSlice.getInitialState()
  },
})

// Ongoing games are saved at every change, so that reloading or closing the app doesn't lose them
let { caller, player } = store.getState()

store.subscribe(() => {
  const state = store.getState()

  state.caller !== caller && saveCaller(state.caller)
  state.player !== player && savePlayer(state.player)
  caller = state.caller
  player = state.player
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
