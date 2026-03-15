"use client"

import { Button } from "@/components/ui/button"

interface PaginationProps {
  currentPage: number
  totalPages: number
  totalItems: number
  pageSize: number
  onPageChange: (page: number) => void
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: PaginationProps) {
  const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const end = Math.min(currentPage * pageSize, totalItems)

  return (
    <div className="flex items-center justify-between text-sm text-white/50">
      <span>
        {totalItems === 0
          ? "Sin resultados"
          : `${start}–${end} de ${totalItems} registro${totalItems !== 1 ? "s" : ""}`}
      </span>
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="ghost"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="h-7 px-2 text-xs text-white/60 hover:bg-white/5 disabled:opacity-30"
        >
          ← Anterior
        </Button>
        <span className="text-white/40">
          {currentPage} / {Math.max(1, totalPages)}
        </span>
        <Button
          size="sm"
          variant="ghost"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="h-7 px-2 text-xs text-white/60 hover:bg-white/5 disabled:opacity-30"
        >
          Siguiente →
        </Button>
      </div>
    </div>
  )
}
