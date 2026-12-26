import { configureStore } from '@reduxjs/toolkit'
import callerReducer, { callerSlice, sync } from './slice/caller-slice'
import playerReducer, { playerSlice } from './slice/player-slice'
import modalReducer from './slice/modal-slice'
import { loadCaller, loadPlayer, saveCaller, savePlayer } from './assets/game-storage'
import { STORAGE_KEYS } from './assets/storage-helpers'


export const store = configureStore({
  reducer: {
    caller: callerReducer,
    modal: modalReducer,
    player: playerReducer
  },
  preloadedState: {
    caller: { ...callerSlice.getInitialState(), ...loadCaller() },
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

// Two windows on the same device show the same game: this event only comes from the other ones
window.addEventListener('storage', ({ key }) => {
  if (key !== STORAGE_KEYS.caller) return

  const savedCaller = loadCaller()
  savedCaller && store.dispatch(sync(savedCaller))
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
