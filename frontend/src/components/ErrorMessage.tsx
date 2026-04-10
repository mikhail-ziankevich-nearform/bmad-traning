import { useEffect } from 'react'

interface ErrorMessageProps {
  message: string
  onRetry?: () => void
  onDismiss: () => void
  duration?: number
}

export function ErrorMessage({
  message,
  onRetry,
  onDismiss,
  duration = 5000,
}: ErrorMessageProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration)
    return () => clearTimeout(timer)
  }, [onDismiss, duration])

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="text-error text-small py-sm px-md motion-safe:animate-fade-in"
    >
      <span>{message}</span>
      {onRetry && (
        <>
          {' '}
          <button
            onClick={onRetry}
            className="text-accent hover:underline font-medium"
          >
            try again
          </button>
        </>
      )}
    </div>
  )
}
