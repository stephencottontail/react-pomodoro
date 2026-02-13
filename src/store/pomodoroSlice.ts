import { createSlice } from '@reduxjs/toolkit'
import type { RootState } from './store'

// Define the TS type for the counter slice's state
export const POMODORO_STATUSES = ['stopped', 'running'] as const
export type PomodoroStatuses = typeof POMODORO_STATUSES[number]

export const POMODORO_STAGES = ['pomodoro', 'short', 'long'] as const
export type PomodoroStages = typeof POMODORO_STAGES[number]

export interface PomodoroStatus {
  status: PomodoroStatuses
  stage: PomodoroStages
  elapsed: number
  
}

// Define the initial value for the slice state
const initialState: PomodoroStatus = {
  status: 'stopped',
  stage: 'pomodoro',
  elapsed: 0,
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
    },
    toPomodoro: state => {
      const previousStage = state.stage

      state.stage = 'pomodoro'
    },
    toShort: state => {
      const previousStage = state.stage

      state.stage = 'short'
    },
    toLong: state => {
      const previousStage = state.stage      

      state.stage = 'long'
    },
  }
})

// Export the generated action creators for use in components
export const { play, stop, toShort, toLong, toPomodoro } = pomodoroSlice.actions

// Export selectors
export const selectStatus = (state: RootState) => state.pomodoro.status

// Export the slice reducer for use in the store configuration
export default pomodoroSlice.reducer
