import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TaskInput } from './TaskInput'

describe('TaskInput', () => {
  it('should render with placeholder text', () => {
    render(<TaskInput onSubmit={vi.fn()} />)
    expect(screen.getByPlaceholderText("What's on your mind today?")).toBeInTheDocument()
  })

  it('should call onSubmit with trimmed text on Enter', () => {
    const onSubmit = vi.fn()
    render(<TaskInput onSubmit={onSubmit} />)

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: '  Pick up prescription  ' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    expect(onSubmit).toHaveBeenCalledWith('Pick up prescription')
  })

  it('should clear input after submission', () => {
    render(<TaskInput onSubmit={vi.fn()} />)

    const input = screen.getByRole('textbox') as HTMLInputElement
    fireEvent.change(input, { target: { value: 'Test task' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    expect(input.value).toBe('')
  })

  it('should not submit when text is empty or whitespace', () => {
    const onSubmit = vi.fn()
    render(<TaskInput onSubmit={onSubmit} />)

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: '   ' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('should not submit on non-Enter keys', () => {
    const onSubmit = vi.fn()
    render(<TaskInput onSubmit={onSubmit} />)

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'Test' } })
    fireEvent.keyDown(input, { key: 'a' })

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('should have autofocus', () => {
    render(<TaskInput onSubmit={vi.fn()} />)
    const input = screen.getByRole('textbox')
    expect(document.activeElement).toBe(input)
  })
})
