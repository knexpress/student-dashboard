export function Skeleton({
  className = '',
  rounded = 'rounded-xl',
}: {
  className?: string
  rounded?: string
}) {
  return (
    <div
      className={`relative isolate overflow-hidden bg-midnight ${rounded} ${className}`}
    >
      <div
        className="animate-shimmer-skeleton absolute inset-0 bg-gradient-to-r from-transparent via-[color:var(--shimmer-mid)] to-transparent bg-[length:200%_100%]"
        aria-hidden
      />
    </div>
  )
}
