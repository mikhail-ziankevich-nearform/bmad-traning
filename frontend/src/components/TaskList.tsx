import type { Todo } from '@/types'
import { TaskRow } from './TaskRow'
import { EmptyState } from './EmptyState'

interface TaskListProps {
  todos: Todo[]
  onToggle?: (id: string) => void
  onDelete?: (id: string) => void
}

export function TaskList({ todos, onToggle, onDelete }: TaskListProps) {
  const activeTodos = todos.filter(t => !t.completed)
  const completedTodos = todos.filter(t => t.completed)

  if (todos.length === 0) {
    return <EmptyState />
  }

  return (
    <div aria-live="polite">
      <section aria-label="Active tasks">
        <div role="group" aria-label={`${activeTodos.length} active tasks`}>
          {activeTodos.map(todo => (
            <TaskRow key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </div>
      </section>
      {completedTodos.length > 0 && (
        <section aria-label="Completed tasks">
          <h2 className="text-tiny uppercase text-text-muted tracking-wider mt-lg mb-sm px-md">
            Completed
          </h2>
          <div role="group" aria-label={`${completedTodos.length} completed tasks`}>
            {completedTodos.map(todo => (
              <TaskRow key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
