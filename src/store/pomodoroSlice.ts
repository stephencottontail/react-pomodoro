import { createSlice } from '@reduxjs/toolkit'
import type { RootState } from './store'
//import type { PayloadAction } from '@reduxjs/toolkit'
//import type { ValidStatuses } from '../types/ValidStatuses'

// Define the TS type for the counter slice's state
const POMODORO_STATUSES = ['stopped', 'running'] as const
export type PomodoroStatuses = typeof POMODORO_STATUSES[number]

export interface PomodoroStatus {
  status: PomodoroStatuses
}

// Define the initial value for the slice state
const initialState: PomodoroStatus = {
  status: 'stopped'
}

// Slices contain Redux reducer logic for updating state, and
// generate actions that can be dispatched to trigger those updates.
export const pomodoroSlice = createSlice({
  name: 'pomodoro',
  initialState,
  // The `reducers` field lets us define reducers and generate associated actions
  reducers: {
    play: state => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.status = 'running'
    },
    stop: state => {
      state.status = 'stopped'
    }
  }
})

// Export the generated action creators for use in components
export const { play, pause, stop } = pomodoroSlice.actions

// Export selectors
export const selectStatus = (state: RootState) => state.pomodoro.status

// Export the slice reducer for use in the store configuration
export default pomodoroSlice.reducer
