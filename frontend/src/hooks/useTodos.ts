import { useState, useEffect, useCallback } from 'react'
import { apiFetch } from '@/api/client'
import type { Todo, TodoListResponse, TodoResponse } from '@/types'

export function useTodos(enabled = true) {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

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
    // Create optimistic todo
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

      // Replace optimistic todo with server response
      setTodos(prev =>
        prev.map(t => (t.id === optimisticTodo.id ? data.todo : t))
      )
    } catch (err) {
      // Remove optimistic todo on failure
      setTodos(prev => prev.filter(t => t.id !== optimisticTodo.id))
      setError(err instanceof Error ? err.message : 'Failed to add task')
    }
  }, [])

  const toggleTodo = useCallback(
    async (id: string) => {
      const todo = todos.find(t => t.id === id)
      if (!todo) return

      // Optimistic toggle
      setTodos(prev =>
        prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
      )

      try {
        await apiFetch<TodoResponse>(`/api/todos/${id}`, {
          method: 'PATCH',
          body: JSON.stringify({ completed: !todo.completed }),
        })
      } catch (err) {
        // Revert on failure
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

  const deleteTodo = useCallback(
    async (id: string) => {
      const todo = todos.find(t => t.id === id)
      if (!todo) return

      // Optimistic removal
      setTodos(prev => prev.filter(t => t.id !== id))

      try {
        await apiFetch<{ success: boolean }>(`/api/todos/${id}`, {
          method: 'DELETE',
        })
      } catch (err) {
        // Restore on failure
        setTodos(prev => {
          const restored = [...prev]
          // Find insertion point to maintain order
          const insertIndex = prev.findIndex(
            t => new Date(t.createdAt) > new Date(todo.createdAt)
          )
          if (insertIndex === -1) {
            restored.push(todo)
          } else {
            restored.splice(insertIndex, 0, todo)
          }
          return restored
        })
        setError(
          err instanceof Error ? err.message : "That didn't work — try again?"
        )
      }
    },
    [todos]
  )

  useEffect(() => {
    if (enabled) {
      fetchTodos()
    }
  }, [enabled, fetchTodos])

  return { todos, loading, error, addTodo, toggleTodo, deleteTodo }
}
