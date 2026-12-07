// each screen remembers in its history entry how many steps back the home screen is, so the back arrow
// of the planner can go home in one go, also after you changed the start on the search screen
export type HistoryState = { homeSteps: number }

export function readHomeSteps(state: unknown): number {
  if (typeof state !== 'object' || state === null) return 0
  const { homeSteps } = state as Partial<HistoryState>
  return typeof homeSteps === 'number' && Number.isInteger(homeSteps) && homeSteps > 0 ? homeSteps : 0
}
