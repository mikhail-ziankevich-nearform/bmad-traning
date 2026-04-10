import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ErrorMessage } from './ErrorMessage'

describe('ErrorMessage', () => {
  it('should render error message', () => {
    render(
      <ErrorMessage message="Couldn't save that" onDismiss={vi.fn()} />
    )
    expect(screen.getByText("Couldn't save that")).toBeInTheDocument()
  })

  it('should render retry button when onRetry provided', () => {
    const onRetry = vi.fn()
    render(
      <ErrorMessage
        message="Couldn't save that"
        onRetry={onRetry}
        onDismiss={vi.fn()}
      />
    )
    fireEvent.click(screen.getByText('try again'))
    expect(onRetry).toHaveBeenCalledOnce()
  })

  it('should auto-dismiss after duration', () => {
    vi.useFakeTimers()
    const onDismiss = vi.fn()
    render(
      <ErrorMessage
        message="Error"
        onDismiss={onDismiss}
        duration={3000}
      />
    )
    vi.advanceTimersByTime(3000)
    expect(onDismiss).toHaveBeenCalledOnce()
    vi.useRealTimers()
  })

  it('should have role="alert"', () => {
    render(
      <ErrorMessage message="Error" onDismiss={vi.fn()} />
    )
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })
})
