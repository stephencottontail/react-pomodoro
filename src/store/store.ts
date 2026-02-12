import type { Action, ThunkAction } from '@reduxjs/toolkit'
import { configureStore } from '@reduxjs/toolkit'
import pomodoroReducer from './pomodoroSlice'

export const store = configureStore({
  reducer: {
    pomodoro: pomodoroReducer,
  },
})

// Infer the type of `store`
export type PomodoroStore = typeof store
export type RootState = ReturnType<PomodoroStore['getState']>
// Infer the `PomodoroDispatch` type from the store itself
export type PomodoroDispatch = PomodoroStore['dispatch']
// Define a reusable type describing thunk functions
export type PomodoroThunk<ThunkReturnType = void> = ThunkAction<
  ThunkReturnType,
  RootState,
  unknown,
  Action
>
