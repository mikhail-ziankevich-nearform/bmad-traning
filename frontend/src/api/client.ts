import type { ApiErrorResponse, SessionResponse } from '@/types'

const STORAGE_KEY = 'quicktodo_session_token'
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function getToken(): string | null {
  return localStorage.getItem(STORAGE_KEY)
}

export function setToken(token: string): void {
  localStorage.setItem(STORAGE_KEY, token)
}

export async function createSession(): Promise<string> {
  const response = await fetch(`${API_BASE}/api/session`, {
    method: 'POST',
  })

  if (!response.ok) {
    throw new Error('Failed to create session')
  }

  const data: SessionResponse = await response.json()
  setToken(data.token)
  return data.token
}

async function parseError(response: Response): Promise<Error> {
  try {
    const data: ApiErrorResponse = await response.json()
    return new Error(data.error.message)
  } catch {
    return new Error(`Request failed with status ${response.status}`)
  }
}

export async function apiFetch<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  let token = getToken()

  if (!token) {
    token = await createSession()
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-Session-Token': token,
      ...options?.headers,
    },
  })

  // Handle 401 — token may have been cleaned up
  if (response.status === 401) {
    token = await createSession()
    const retryResponse = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-Session-Token': token,
        ...options?.headers,
      },
    })

    if (!retryResponse.ok) {
      throw await parseError(retryResponse)
    }

    return retryResponse.json() as Promise<T>
  }

  if (!response.ok) {
    throw await parseError(response)
  }

  return response.json() as Promise<T>
}
