import React from "react"

interface EmptyStateProps {
  message?: string
  action?: React.ReactNode
}

export function EmptyState({
  message = "No hay registros para mostrar",
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-white/10 bg-[#0d0d0d] py-16 text-center">
      <svg
        className="h-10 w-10 text-white/20"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20 13V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6m16 0v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4m16 0H4"
        />
      </svg>
      <p className="text-sm text-white/40">{message}</p>
      {action && <div>{action}</div>}
    </div>
  )
}
