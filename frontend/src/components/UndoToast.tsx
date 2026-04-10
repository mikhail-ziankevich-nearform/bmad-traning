import { useEffect } from 'react'

interface UndoToastProps {
  message: string
  onUndo: () => void
  onDismiss: () => void
  duration?: number
}

export function UndoToast({
  message,
  onUndo,
  onDismiss,
  duration = 5000,
}: UndoToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration)
    return () => clearTimeout(timer)
  }, [onDismiss, duration])

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed bottom-md left-1/2 -translate-x-1/2 bg-toast-bg text-toast-text px-lg py-[12px] rounded-lg text-small flex items-center gap-lg shadow-lg motion-safe:animate-slide-up z-50 max-w-[560px] w-[calc(100%-2rem)]"
    >
      <span className="flex-1">{message}</span>
      <button
        onClick={onUndo}
        className="text-completion font-medium hover:underline flex-shrink-0"
      >
        Undo
      </button>
    </div>
  )
}
