import { useState, useRef, useEffect } from 'react'

interface TaskInputProps {
  onSubmit: (text: string) => void
}

export function TaskInput({ onSubmit }: TaskInputProps) {
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const trimmed = text.trim()
      if (trimmed) {
        onSubmit(trimmed)
        setText('')
      }
    }
  }

  return (
    <input
      ref={inputRef}
      type="text"
      value={text}
      onChange={e => setText(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder="What's on your mind today?"
      className="w-full h-[52px] px-md text-body text-text-primary bg-transparent border-0 border-b-2 border-border placeholder:text-text-muted focus-visible:border-accent focus-visible:outline-none"
      aria-label="Add a new task"
    />
  )
}
