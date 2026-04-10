import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { TaskRow } from './TaskRow'
import type { Todo } from '@/types'

describe('TaskRow', () => {
  const activeTodo: Todo = {
    id: '1',
    text: 'Pick up prescription',
    completed: false,
    createdAt: new Date().toISOString(),
  }

  const completedTodo: Todo = {
    id: '2',
    text: 'Call dentist',
    completed: true,
    createdAt: new Date().toISOString(),
  }

  it('should render task text', () => {
    render(<TaskRow todo={activeTodo} />)
    expect(screen.getByText('Pick up prescription')).toBeInTheDocument()
  })

  it('should render a timestamp', () => {
    render(<TaskRow todo={activeTodo} />)
    // Today's task should show a time
    const row = screen.getByRole('listitem')
    expect(row.querySelectorAll('span').length).toBeGreaterThanOrEqual(2)
  })

  it('should render empty circle for active task', () => {
    const { container } = render(<TaskRow todo={activeTodo} />)
    const circle = container.querySelector('.rounded-full')
    expect(circle).toBeInTheDocument()
    expect(circle?.classList.contains('bg-completion')).toBe(false)
  })

  it('should render filled circle for completed task', () => {
    const { container } = render(<TaskRow todo={completedTodo} />)
    const circle = container.querySelector('.rounded-full')
    expect(circle?.classList.contains('bg-completion')).toBe(true)
  })

  it('should show strikethrough for completed task', () => {
    render(<TaskRow todo={completedTodo} />)
    const text = screen.getByText('Call dentist')
    expect(text.classList.contains('line-through')).toBe(true)
  })
})
