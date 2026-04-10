import { useState, useEffect } from 'react'
import { useSession } from '@/hooks/useSession'
import { useTodos } from '@/hooks/useTodos'
import { TaskInput } from '@/components/TaskInput'
import { TaskList } from '@/components/TaskList'
import { UndoToast } from '@/components/UndoToast'
import { ErrorMessage } from '@/components/ErrorMessage'
import { LoadingState } from '@/components/LoadingState'

function App() {
  const { isReady } = useSession()
  const {
    todos,
    loading,
    error,
    clearError,
    addTodo,
    toggleTodo,
    deleteTodo,
    undoDelete,
    dismissDelete,
    pendingDelete,
  } = useTodos(isReady)

  // Delayed loading indicator — only show after 200ms
  const [showLoader, setShowLoader] = useState(false)
  useEffect(() => {
    if (!loading) {
      setShowLoader(false)
      return
    }
    const timer = setTimeout(() => setShowLoader(true), 200)
    return () => clearTimeout(timer)
  }, [loading])

  if (!isReady) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-text-muted text-small">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[560px] md:max-w-[600px] lg:max-w-[560px] px-md md:px-lg lg:px-md pt-lg lg:pt-2xl">
        <h1 className="text-center text-title font-semibold text-text-primary mb-lg">
          QuickTodo
        </h1>
        <div className="sticky top-0 z-10 bg-background pb-sm md:static mb-lg">
          <TaskInput onSubmit={addTodo} />
          {error && (
            <ErrorMessage message={error} onDismiss={clearError} />
          )}
        </div>
        {loading ? (
          showLoader ? <LoadingState /> : null
        ) : (
          <TaskList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        )}
      </div>
      {pendingDelete && (
        <UndoToast
          message="Task deleted."
          onUndo={undoDelete}
          onDismiss={dismissDelete}
        />
      )}
    </div>
  )
}

export default App
