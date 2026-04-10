export function LoadingState() {
  return (
    <div
      role="status"
      aria-label="Loading your tasks"
      className="flex justify-center pt-2xl"
    >
      <div className="w-8 h-8 rounded-full bg-text-muted/30 motion-safe:animate-pulse" />
    </div>
  )
}
