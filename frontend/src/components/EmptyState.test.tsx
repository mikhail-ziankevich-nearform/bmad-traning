import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { EmptyState } from './EmptyState'

describe('EmptyState', () => {
  it('should render encouragement text', () => {
    render(<EmptyState />)
    expect(screen.getByText("What's on your mind today?")).toBeInTheDocument()
  })
})
