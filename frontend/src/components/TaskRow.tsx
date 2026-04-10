import type { Todo } from '@/types'

interface TaskRowProps {
  todo: Todo
  onToggle?: (id: string) => void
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

export function TaskRow({ todo, onToggle }: TaskRowProps) {
  const handleClick = () => {
    onToggle?.(todo.id)
  }

  return (
    <div
      role="listitem"
      onClick={handleClick}
      className={`flex items-center gap-[12px] min-h-[56px] px-md py-[12px] border-b border-border ${
        onToggle ? 'cursor-pointer' : ''
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 ${
          todo.completed
            ? 'bg-completion border-completion'
            : 'border-text-muted'
        }`}
      />
      <span
        className={`text-body flex-1 ${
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
    </div>
  )
}
