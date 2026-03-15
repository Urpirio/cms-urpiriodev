"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"

export interface ColumnDef<T> {
  key: keyof T | string
  header: string
  render?: (item: T) => React.ReactNode
}

interface DataTableProps<T> {
  columns: ColumnDef<T>[]
  data: T[]
  searchKey?: keyof T
  pageSize?: number
  onEdit?: (item: T) => void
  onDelete?: (item: T) => void
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  searchKey,
  pageSize = 10,
  onEdit,
  onDelete,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const filtered = useMemo(() => {
    if (!searchKey || !search.trim()) return data
    const q = search.toLowerCase()
    return data.filter((item) => {
      const val = item[searchKey as keyof T]
      return String(val ?? "").toLowerCase().includes(q)
    })
  }, [data, search, searchKey])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const handleSearch = (value: string) => {
    setSearch(value)
    setCurrentPage(1)
  }

  const showActions = onEdit || onDelete

  return (
    <div className="flex flex-col gap-4">
      {searchKey && (
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Buscar..."
          className="w-full max-w-sm rounded-md border border-white/10 bg-[#0d0d0d] px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
        />
      )}

      <div className="overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full text-sm text-white">
          <thead>
            <tr className="border-b border-white/10 bg-[#0d0d0d]">
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className="px-4 py-3 text-left font-medium text-white/60"
                >
                  {col.header}
                </th>
              ))}
              {showActions && (
                <th className="px-4 py-3 text-right font-medium text-white/60">
                  Acciones
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (showActions ? 1 : 0)}
                  className="px-4 py-8 text-center text-white/40"
                >
                  No hay registros
                </td>
              </tr>
            ) : (
              paginated.map((item, idx) => (
                <tr
                  key={idx}
                  className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                >
                  {columns.map((col) => (
                    <td key={String(col.key)} className="px-4 py-3 text-white/80">
                      {col.render
                        ? col.render(item)
                        : String(item[col.key as keyof T] ?? "")}
                    </td>
                  ))}
                  {showActions && (
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {onEdit && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => onEdit(item)}
                            className="h-7 px-2 text-xs text-white/60 hover:bg-green-400/10 hover:text-green-400"
                          >
                            Editar
                          </Button>
                        )}
                        {onDelete && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => onDelete(item)}
                            className="h-7 px-2 text-xs text-white/60 hover:bg-red-400/10 hover:text-red-400"
                          >
                            Eliminar
                          </Button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-white/50">
          <span>
            {filtered.length} registro{filtered.length !== 1 ? "s" : ""}
          </span>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="h-7 px-2 text-xs text-white/60 hover:bg-white/5 disabled:opacity-30"
            >
              ← Anterior
            </Button>
            <span className="text-white/40">
              {currentPage} / {totalPages}
            </span>
            <Button
              size="sm"
              variant="ghost"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="h-7 px-2 text-xs text-white/60 hover:bg-white/5 disabled:opacity-30"
            >
              Siguiente →
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
