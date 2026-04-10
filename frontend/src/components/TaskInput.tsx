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

  const handleSubmit = () => {
    const trimmed = text.trim()
    if (trimmed) {
      onSubmit(trimmed)
      setText('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit()
    }
  }

  return (
    <div className="flex items-center gap-sm">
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
      <button
        onClick={handleSubmit}
        className="md:hidden h-[44px] px-md bg-accent text-toast-text rounded-lg text-small font-medium flex-shrink-0 active:bg-accent-hover"
        aria-label="Add task"
      >
        Add
      </button>
    </div>
  )
}
