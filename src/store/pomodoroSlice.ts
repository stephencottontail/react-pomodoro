import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './store'

// Define the TS type for the counter slice's state
export const POMODORO_STATUSES = ['stopped', 'running'] as const
export type PomodoroStatuses = typeof POMODORO_STATUSES[number]

export const POMODORO_STAGES = ['pomodoro', 'short', 'long'] as const
export type PomodoroStages = typeof POMODORO_STAGES[number]

export interface PomodoroState {
  status: PomodoroStatuses
  stage: PomodoroStages
  elapsed: number
  laps: number
  durations: Record<PomodoroStages, number>
}

// Define the initial value for the slice state
const initialState: PomodoroState = {
  status: 'stopped',
  stage: 'pomodoro',
  elapsed: 0,
  laps: 0,
  durations: {
    pomodoro: 25 * 60,
    short: 5 * 60,
    long: 15 * 60,
  }
}

const moveToPomodoro = (state: PomodoroState) => {
  if ((state.stage) === 'short') {
    state.laps += 1
  }

  if ((state.stage) === 'long') {
    state.laps = 0
  }

  state.elapsed = 0
  state.stage = 'pomodoro'
}

const moveToShort = (state: PomodoroState) => {
  state.elapsed = 0
  state.stage = 'short'
}

const moveToLong = (state: PomodoroState) => {
  state.elapsed = 0
  state.stage = 'long'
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
    tick: (state, action: PayloadAction<number>) => {
      const duration = state.durations[state.stage]
      state.elapsed += action.payload

      if (Math.trunc(state.elapsed) >= duration) {
	if (state.stage === 'short' || state.stage === 'long') {
	  moveToPomodoro(state)
	} else if (state.laps === 3) {
	  moveToLong(state)
	} else {
	  moveToShort(state)
	}
      }
    },
    toPomodoro: state => {
      moveToPomodoro(state)
    },
    toShort: state => {
      moveToShort(state)
    },
    toLong: state => {
      moveToLong(state)
    },
  }
})

// Export the generated action creators for use in components
export const { play, stop, tick, toShort, toLong, toPomodoro } = pomodoroSlice.actions

// Export selectors
export const selectStatus = (state: RootState) => state.pomodoro.status
export const selectStage = (state: RootState) => state.pomodoro.stage
export const selectElapsed = (state: RootState) => state.pomodoro.elapsed
export const selectLaps = (state: RootState) => state.pomodoro.laps
export const selectDurations = (state: RootState) => state.pomodoro.durations

// Export the slice reducer for use in the store configuration
export default pomodoroSlice.reducer
