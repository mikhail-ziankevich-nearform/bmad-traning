export interface TodoResponse {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

export interface ApiError {
  code: string
  message: string
}

export interface ErrorResponse {
  error: ApiError
}

export interface SessionResponse {
  token: string
}

export interface HealthResponse {
  status: 'ok' | 'degraded'
  db: 'ok' | 'error'
}
