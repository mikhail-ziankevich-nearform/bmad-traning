import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { LoadingState } from './LoadingState'

describe('LoadingState', () => {
  it('should render with status role', () => {
    render(<LoadingState />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('should have accessible label', () => {
    render(<LoadingState />)
    expect(screen.getByLabelText('Loading your tasks')).toBeInTheDocument()
  })
})
