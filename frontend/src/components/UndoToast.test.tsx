import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { UndoToast } from './UndoToast'

describe('UndoToast', () => {
  it('should render message and undo button', () => {
    render(
      <UndoToast message="Task deleted." onUndo={vi.fn()} onDismiss={vi.fn()} />
    )
    expect(screen.getByText('Task deleted.')).toBeInTheDocument()
    expect(screen.getByText('Undo')).toBeInTheDocument()
  })

  it('should call onUndo when Undo is clicked', () => {
    const onUndo = vi.fn()
    render(
      <UndoToast message="Task deleted." onUndo={onUndo} onDismiss={vi.fn()} />
    )
    fireEvent.click(screen.getByText('Undo'))
    expect(onUndo).toHaveBeenCalledOnce()
  })

  it('should call onDismiss after duration', () => {
    vi.useFakeTimers()
    const onDismiss = vi.fn()
    render(
      <UndoToast
        message="Task deleted."
        onUndo={vi.fn()}
        onDismiss={onDismiss}
        duration={3000}
      />
    )
    expect(onDismiss).not.toHaveBeenCalled()
    vi.advanceTimersByTime(3000)
    expect(onDismiss).toHaveBeenCalledOnce()
    vi.useRealTimers()
  })

  it('should have role="alert" for screen readers', () => {
    render(
      <UndoToast message="Task deleted." onUndo={vi.fn()} onDismiss={vi.fn()} />
    )
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })
})
