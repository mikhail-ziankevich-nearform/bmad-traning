import type { Todo } from '@/types'
import { TaskRow } from './TaskRow'

interface TaskListProps {
  todos: Todo[]
  onToggle?: (id: string) => void
  onDelete?: (id: string) => void
}

export function TaskList({ todos, onToggle, onDelete }: TaskListProps) {
  const activeTodos = todos.filter(t => !t.completed)
  const completedTodos = todos.filter(t => t.completed)

  if (todos.length === 0) {
    return (
      <div className="text-center pt-2xl">
        <p className="text-text-secondary text-small">
          What's on your mind today?
        </p>
      </div>
    )
  }

  return (
    <div role="list">
      {activeTodos.map(todo => (
        <TaskRow key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
      {completedTodos.length > 0 && (
        <>
          <div className="text-tiny uppercase text-text-muted tracking-wider mt-lg mb-sm px-md">
            Completed
          </div>
          {completedTodos.map(todo => (
            <TaskRow key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </>
      )}
    </div>
  )
}
