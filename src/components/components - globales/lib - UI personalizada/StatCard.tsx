import React from "react"

interface StatCardProps {
  label: string
  value: number | string
  icon?: React.ReactNode
}

export function StatCard({ label, value, icon }: StatCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-[#111111] px-5 py-4 hover:border-green-400/30 hover:shadow-lg hover:shadow-green-400/5 transition-all duration-300">
      {icon && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-400/10 text-green-400">
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="truncate text-sm text-gray-400 font-light">{label}</p>
      </div>
    </div>
  )
}
