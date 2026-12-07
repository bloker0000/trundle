const MAX_RETRIES = 2

export type ProblemCode = 'not-recorded' | 'offline'

export class AppProblem extends Error {
  readonly code: ProblemCode

  constructor(code: ProblemCode) {
    super(code)
    this.code = code
  }
}

const messages: Record<ProblemCode, string> = {
  'not-recorded': 'This demo has no route for this trip. Pick one of the places in the list.',
  offline: 'No internet. Trundle only works with a connection.',
}

export function getProblemMessage(error: unknown): string {
  return messages[error instanceof AppProblem ? error.code : 'offline']
}

// trying again helps a bad connection, not a route that was never recorded
export function shouldRetry(failureCount: number, error: unknown): boolean {
  const isMissing = error instanceof AppProblem && error.code === 'not-recorded'
  return !isMissing && failureCount < MAX_RETRIES
}
