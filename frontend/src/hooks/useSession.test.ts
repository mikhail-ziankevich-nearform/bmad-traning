import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useSession } from './useSession'
import * as client from '@/api/client'

vi.mock('@/api/client', () => ({
  getToken: vi.fn(),
  createSession: vi.fn(),
}))

describe('useSession', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should create a new session when no token exists', async () => {
    vi.mocked(client.getToken).mockReturnValue(null)
    vi.mocked(client.createSession).mockResolvedValue('new-token')

    const { result } = renderHook(() => useSession())

    expect(result.current.isReady).toBe(false)

    await waitFor(() => {
      expect(result.current.isReady).toBe(true)
    })

    expect(result.current.token).toBe('new-token')
    expect(client.createSession).toHaveBeenCalledOnce()
  })

  it('should reuse existing token from localStorage', async () => {
    vi.mocked(client.getToken).mockReturnValue('existing-token')

    const { result } = renderHook(() => useSession())

    await waitFor(() => {
      expect(result.current.isReady).toBe(true)
    })

    expect(result.current.token).toBe('existing-token')
    expect(client.createSession).not.toHaveBeenCalled()
  })
})
