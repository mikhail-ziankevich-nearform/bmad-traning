import { useState, useEffect, useCallback } from 'react'
import { apiFetch } from '@/api/client'
import type { Todo, TodoListResponse, TodoResponse } from '@/types'

export function useTodos() {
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

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  return { todos, loading, error, addTodo }
}
