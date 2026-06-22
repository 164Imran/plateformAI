'use client'

export function StreamingIndicator() {
  return (
    <div
      className="pl-4 py-2"
      style={{ borderLeft: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 bg-[#F5A623] animate-pulse-dot"
            style={{ animationDelay: `${i * 180}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
