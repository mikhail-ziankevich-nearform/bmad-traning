import { useSession } from '@/hooks/useSession'
import { useTodos } from '@/hooks/useTodos'
import { TaskInput } from '@/components/TaskInput'
import { TaskList } from '@/components/TaskList'

function App() {
  const { isReady } = useSession()
  const { todos, loading, addTodo, toggleTodo, deleteTodo } = useTodos(isReady)

  if (!isReady) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-text-muted text-small">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[560px] px-md pt-2xl">
        <h1 className="text-center text-title font-semibold text-text-primary mb-lg">
          QuickTodo
        </h1>
        <div className="mb-lg">
          <TaskInput onSubmit={addTodo} />
        </div>
        {loading ? (
          <p className="text-center text-text-muted text-small pt-lg">
            Loading tasks...
          </p>
        ) : (
          <TaskList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        )}
      </div>
    </div>
  )
}

export default App
