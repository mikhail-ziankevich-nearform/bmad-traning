import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, waitFor, act } from '@testing-library/react'
import { useTodos } from './useTodos'
import * as client from '@/api/client'

vi.mock('@/api/client', () => ({
  apiFetch: vi.fn(),
  getToken: vi.fn(() => 'test-token'),
  setToken: vi.fn(),
  createSession: vi.fn(),
}))

describe('useTodos', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should fetch todos on mount', async () => {
    vi.mocked(client.apiFetch).mockResolvedValueOnce({
      todos: [
        { id: '1', text: 'Test task', completed: false, createdAt: '2026-04-10T08:00:00Z' },
      ],
    })

    const { result } = renderHook(() => useTodos())

    expect(result.current.loading).toBe(true)

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].text).toBe('Test task')
  })

  it('should return empty array when no todos exist', async () => {
    vi.mocked(client.apiFetch).mockResolvedValueOnce({ todos: [] })

    const { result } = renderHook(() => useTodos())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.todos).toEqual([])
  })

  it('should add a todo optimistically then replace with server response', async () => {
    vi.mocked(client.apiFetch)
      .mockResolvedValueOnce({ todos: [] }) // initial fetch
      .mockResolvedValueOnce({
        todo: { id: 'server-id', text: 'New task', completed: false, createdAt: '2026-04-10T08:00:00Z' },
      }) // POST response

    const { result } = renderHook(() => useTodos())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    await act(async () => {
      await result.current.addTodo('New task')
    })

    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].id).toBe('server-id')
    expect(result.current.todos[0].text).toBe('New task')
  })

  it('should remove optimistic todo on failure', async () => {
    vi.mocked(client.apiFetch)
      .mockResolvedValueOnce({ todos: [] }) // initial fetch
      .mockRejectedValueOnce(new Error('Network error')) // POST failure

    const { result } = renderHook(() => useTodos())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    await act(async () => {
      await result.current.addTodo('Failing task')
    })

    expect(result.current.todos).toHaveLength(0)
    expect(result.current.error).toBe('Network error')
  })

  it('should toggle a todo optimistically', async () => {
    const todo = { id: '1', text: 'Test', completed: false, createdAt: '2026-04-10T08:00:00Z' }
    vi.mocked(client.apiFetch)
      .mockResolvedValueOnce({ todos: [todo] }) // initial fetch
      .mockResolvedValueOnce({ todo: { ...todo, completed: true } }) // PATCH response

    const { result } = renderHook(() => useTodos())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    await act(async () => {
      await result.current.toggleTodo('1')
    })

    expect(result.current.todos[0].completed).toBe(true)
  })

  it('should revert toggle on failure', async () => {
    const todo = { id: '1', text: 'Test', completed: false, createdAt: '2026-04-10T08:00:00Z' }
    vi.mocked(client.apiFetch)
      .mockResolvedValueOnce({ todos: [todo] }) // initial fetch
      .mockRejectedValueOnce(new Error('Server error')) // PATCH failure

    const { result } = renderHook(() => useTodos())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    await act(async () => {
      await result.current.toggleTodo('1')
    })

    expect(result.current.todos[0].completed).toBe(false)
    expect(result.current.error).toBe('Server error')
  })

  it('should delete a todo optimistically and expose pendingDelete', async () => {
    const todo = { id: '1', text: 'Delete me', completed: false, createdAt: '2026-04-10T08:00:00Z' }
    vi.mocked(client.apiFetch)
      .mockResolvedValueOnce({ todos: [todo] }) // initial fetch

    const { result } = renderHook(() => useTodos())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    act(() => {
      result.current.deleteTodo('1')
    })

    expect(result.current.todos).toHaveLength(0)
    expect(result.current.pendingDelete).not.toBeNull()
    expect(result.current.pendingDelete?.text).toBe('Delete me')
  })

  it('should restore todo on undoDelete', async () => {
    const todo = { id: '1', text: 'Restore me', completed: false, createdAt: '2026-04-10T08:00:00Z' }
    vi.mocked(client.apiFetch)
      .mockResolvedValueOnce({ todos: [todo] }) // initial fetch

    const { result } = renderHook(() => useTodos())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    act(() => {
      result.current.deleteTodo('1')
    })

    expect(result.current.todos).toHaveLength(0)

    act(() => {
      result.current.undoDelete()
    })

    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].text).toBe('Restore me')
    expect(result.current.pendingDelete).toBeNull()
  })
})
