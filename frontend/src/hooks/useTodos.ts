import { useState, useEffect, useCallback, useRef } from 'react'
import { apiFetch } from '@/api/client'
import type { Todo, TodoListResponse, TodoResponse } from '@/types'

interface PendingDelete {
  todo: Todo
  timeoutId: ReturnType<typeof setTimeout>
}

export function useTodos(enabled = true) {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null)
  const pendingDeleteRef = useRef<PendingDelete | null>(null)

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true)
      const data = await apiFetch<TodoListResponse>('/api/todos')
      setTodos(data.todos)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }, [])

  const addTodo = useCallback(async (text: string) => {
    const optimisticTodo: Todo = {
      id: `optimistic-${Date.now()}`,
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    setTodos(prev => [...prev, optimisticTodo])

    try {
      const data = await apiFetch<TodoResponse>('/api/todos', {
        method: 'POST',
        body: JSON.stringify({ text }),
      })

      setTodos(prev =>
        prev.map(t => (t.id === optimisticTodo.id ? data.todo : t))
      )
    } catch (err) {
      setTodos(prev => prev.filter(t => t.id !== optimisticTodo.id))
      setError(err instanceof Error ? err.message : 'Failed to add task')
    }
  }, [])

  const toggleTodo = useCallback(
    async (id: string) => {
      const todo = todos.find(t => t.id === id)
      if (!todo) return

      setTodos(prev =>
        prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
      )

      try {
        await apiFetch<TodoResponse>(`/api/todos/${id}`, {
          method: 'PATCH',
          body: JSON.stringify({ completed: !todo.completed }),
        })
      } catch (err) {
        setTodos(prev =>
          prev.map(t =>
            t.id === id ? { ...t, completed: todo.completed } : t
          )
        )
        setError(
          err instanceof Error ? err.message : "That didn't work — try again?"
        )
      }
    },
    [todos]
  )

  const confirmDelete = useCallback(async (id: string) => {
    try {
      await apiFetch<{ success: boolean }>(`/api/todos/${id}`, {
        method: 'DELETE',
      })
    } catch {
      // Already removed from UI — silent failure for confirmed deletes
    }
  }, [])

  const deleteTodo = useCallback(
    (id: string) => {
      const todo = todos.find(t => t.id === id)
      if (!todo) return

      // If there's an existing pending delete, confirm it immediately
      if (pendingDeleteRef.current) {
        clearTimeout(pendingDeleteRef.current.timeoutId)
        confirmDelete(pendingDeleteRef.current.todo.id)
      }

      // Remove from UI
      setTodos(prev => prev.filter(t => t.id !== id))

      // Set up undo window
      const timeoutId = setTimeout(() => {
        confirmDelete(id)
        setPendingDelete(null)
        pendingDeleteRef.current = null
      }, 5000)

      const pending = { todo, timeoutId }
      setPendingDelete(pending)
      pendingDeleteRef.current = pending
    },
    [todos, confirmDelete]
  )

  const undoDelete = useCallback(() => {
    if (!pendingDeleteRef.current) return

    clearTimeout(pendingDeleteRef.current.timeoutId)
    const restoredTodo = pendingDeleteRef.current.todo

    // Restore to list in correct position
    setTodos(prev => {
      const restored = [...prev]
      const insertIndex = restored.findIndex(
        t => new Date(t.createdAt) > new Date(restoredTodo.createdAt)
      )
      if (insertIndex === -1) {
        restored.push(restoredTodo)
      } else {
        restored.splice(insertIndex, 0, restoredTodo)
      }
      return restored
    })

    setPendingDelete(null)
    pendingDeleteRef.current = null
  }, [])

  const dismissDelete = useCallback(() => {
    if (!pendingDeleteRef.current) return

    clearTimeout(pendingDeleteRef.current.timeoutId)
    confirmDelete(pendingDeleteRef.current.todo.id)
    setPendingDelete(null)
    pendingDeleteRef.current = null
  }, [confirmDelete])

  useEffect(() => {
    if (enabled) {
      fetchTodos()
    }
  }, [enabled, fetchTodos])

  const clearError = useCallback(() => setError(null), [])

  return {
    todos,
    loading,
    error,
    clearError,
    addTodo,
    toggleTodo,
    deleteTodo,
    undoDelete,
    dismissDelete,
    pendingDelete: pendingDelete ? pendingDelete.todo : null,
  }
}
