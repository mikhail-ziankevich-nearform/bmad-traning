import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { TaskList } from './TaskList'
import type { Todo } from '@/types'

describe('TaskList', () => {
  const todos: Todo[] = [
    { id: '1', text: 'Active task 1', completed: false, createdAt: '2026-04-10T08:00:00Z' },
    { id: '2', text: 'Active task 2', completed: false, createdAt: '2026-04-10T09:00:00Z' },
    { id: '3', text: 'Done task', completed: true, createdAt: '2026-04-10T07:00:00Z' },
  ]

  it('should render all todos', () => {
    render(<TaskList todos={todos} />)
    expect(screen.getByText('Active task 1')).toBeInTheDocument()
    expect(screen.getByText('Active task 2')).toBeInTheDocument()
    expect(screen.getByText('Done task')).toBeInTheDocument()
  })

  it('should show "Completed" label when completed todos exist', () => {
    render(<TaskList todos={todos} />)
    expect(screen.getByText('Completed')).toBeInTheDocument()
  })

  it('should not show "Completed" label when no completed todos', () => {
    const activeTodos = todos.filter(t => !t.completed)
    render(<TaskList todos={activeTodos} />)
    expect(screen.queryByText('Completed')).not.toBeInTheDocument()
  })

  it('should show empty state when no todos', () => {
    render(<TaskList todos={[]} />)
    expect(screen.getByText("What's on your mind today?")).toBeInTheDocument()
  })

  it('should render active todos before completed', () => {
    const { container } = render(<TaskList todos={todos} />)
    const items = container.querySelectorAll('[role="listitem"]')
    // First two should be active, last should be completed
    expect(items[0].textContent).toContain('Active task 1')
    expect(items[1].textContent).toContain('Active task 2')
    expect(items[2].textContent).toContain('Done task')
  })

  it('should use role="list"', () => {
    render(<TaskList todos={todos} />)
    expect(screen.getByRole('list')).toBeInTheDocument()
  })
})
