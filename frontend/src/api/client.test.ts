import { describe, it, expect, beforeEach, vi } from 'vitest'
import { getToken, setToken, createSession, apiFetch } from './client'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key]
    }),
    clear: vi.fn(() => {
      store = {}
    }),
  }
})()

Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock })

// Mock fetch
const mockFetch = vi.fn()
Object.defineProperty(globalThis, 'fetch', { value: mockFetch })

describe('API client', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorageMock.clear()
  })

  describe('getToken / setToken', () => {
    it('should return null when no token exists', () => {
      expect(getToken()).toBeNull()
    })

    it('should store and retrieve a token', () => {
      setToken('test-token')
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'quicktodo_session_token',
        'test-token'
      )
    })
  })

  describe('createSession', () => {
    it('should POST to /api/session and store the returned token', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ token: 'new-session-token' }),
      })

      const token = await createSession()

      expect(token).toBe('new-session-token')
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/session'),
        { method: 'POST' }
      )
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'quicktodo_session_token',
        'new-session-token'
      )
    })

    it('should throw when session creation fails', async () => {
      mockFetch.mockResolvedValueOnce({ ok: false, status: 500 })

      await expect(createSession()).rejects.toThrow('Failed to create session')
    })
  })

  describe('apiFetch', () => {
    it('should attach X-Session-Token header to requests', async () => {
      setToken('existing-token')
      localStorageMock.getItem.mockReturnValue('existing-token')

      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({ todos: [] }),
      })

      await apiFetch('/api/todos')

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/todos'),
        expect.objectContaining({
          headers: expect.objectContaining({
            'X-Session-Token': 'existing-token',
          }),
        })
      )
    })

    it('should create a session if no token exists', async () => {
      localStorageMock.getItem.mockReturnValue(null)

      // First call: createSession
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ token: 'auto-created-token' }),
      })
      // Second call: actual request
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({ todos: [] }),
      })

      await apiFetch('/api/todos')

      expect(mockFetch).toHaveBeenCalledTimes(2)
    })

    it('should retry with a new session on 401', async () => {
      localStorageMock.getItem.mockReturnValue('expired-token')

      // First call: returns 401
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 401,
        json: async () => ({
          error: { code: 'SESSION_REQUIRED', message: 'Invalid' },
        }),
      })
      // Second call: createSession
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ token: 'new-token' }),
      })
      // Third call: retry original request
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({ todos: [] }),
      })

      const result = await apiFetch('/api/todos')

      expect(result).toEqual({ todos: [] })
      expect(mockFetch).toHaveBeenCalledTimes(3)
    })
  })
})
