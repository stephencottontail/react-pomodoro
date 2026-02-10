const VALID_STATUSES = ['paused', 'pomodoro', 'short', 'long' ] as const
export type ValidStatuses = typeof VALID_STATUSES[number]



