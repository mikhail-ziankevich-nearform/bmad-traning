import type { Todo } from '@/types'

interface TaskRowProps {
  todo: Todo
  onToggle?: (id: string) => void
  onDelete?: (id: string) => void
}

function formatTimestamp(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today.getTime() - 86400000)
  const taskDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())

  if (taskDate.getTime() === today.getTime()) {
    return date.toLocaleTimeString(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  if (taskDate.getTime() === yesterday.getTime()) {
    return 'Yesterday'
  }

  if (date.getFullYear() === now.getFullYear()) {
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    })
  }

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function TaskRow({ todo, onToggle, onDelete }: TaskRowProps) {
  const handleClick = () => {
    onToggle?.(todo.id)
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete?.(todo.id)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onToggle?.(todo.id)
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault()
      onDelete?.(todo.id)
    }
  }

  return (
    <div
      role="checkbox"
      aria-checked={todo.completed}
      aria-label={`${todo.text} — ${todo.completed ? 'complete' : 'incomplete'}`}
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`group flex items-center gap-[12px] min-h-[56px] px-md py-[12px] border-b border-border hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[-2px] ${
        onToggle ? 'cursor-pointer' : ''
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 motion-safe:transition-all motion-safe:duration-250 motion-safe:ease-in-out ${
          todo.completed
            ? 'bg-completion border-completion scale-110'
            : 'border-text-muted scale-100'
        }`}
      />
      <span
        className={`text-body flex-1 motion-safe:transition-all motion-safe:duration-250 motion-safe:ease-in-out ${
          todo.completed
            ? 'line-through text-text-secondary'
            : 'text-text-primary'
        }`}
      >
        {todo.text}
      </span>
      <span className="text-small text-text-secondary flex-shrink-0">
        {formatTimestamp(todo.createdAt)}
      </span>
      {onDelete && (
        <button
          onClick={handleDelete}
          className="opacity-100 md:opacity-0 md:group-hover:opacity-100 text-text-muted hover:text-error flex-shrink-0 p-[10px] min-w-[44px] min-h-[44px] flex items-center justify-center transition-opacity"
          aria-label={`Delete ${todo.text}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  )
}
