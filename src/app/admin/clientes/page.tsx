'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'motion/react'
import toast from 'react-hot-toast'
import { apiGet, apiPut } from '@/lib/api-client'
import { SearchBar } from '@/components/components - globales/lib - UI personalizada/SearchBar'
import { Pagination } from '@/components/components - globales/lib - UI personalizada/Pagination'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Cliente, SolicitudCliente } from '@/types'

const PAGE_SIZE = 10

interface ClientesResponse {
  data: (Cliente & { solicitud?: SolicitudCliente })[]
  total: number
}

function getInitials(first: string, last: string) {
  return `${first[0] ?? ''}${last[0] ?? ''}`.toUpperCase()
}

export default function ClientesPage() {
  const [clientes, setClientes] = useState<(Cliente & { solicitud?: SolicitudCliente })[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<(Cliente & { solicitud?: SolicitudCliente }) | null>(null)

  const fetchClientes = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: String(page), limit: String(PAGE_SIZE),
        ...(search && { search }),
        ...(statusFilter && { status: statusFilter }),
        ...(categoryFilter && { category: categoryFilter }),
      })
      const result = await apiGet<ClientesResponse>(`/api/admin/clientes?${params}`)
      setClientes(result.data)
      setTotal(result.total)
    } catch {
      toast.error('Error al cargar los clientes')
    } finally {
      setLoading(false)
    }
  }, [page, search, statusFilter, categoryFilter])

  useEffect(() => { fetchClientes() }, [fetchClientes])

  const handleSearch = (value: string) => { setSearch(value); setPage(1) }
  const handleStatusFilter = (value: string | null) => { setStatusFilter(value || ''); setPage(1) }
  const handleCategoryFilter = (value: string | null) => { setCategoryFilter(value || ''); setPage(1) }

  const toggleStatus = async (cliente: Cliente & { solicitud?: SolicitudCliente }) => {
    try {
      await apiPut(`/api/admin/clientes-status`, { clientId: cliente.clientId, status_cliente: !cliente.status_cliente })
      toast.success('Estado actualizado')
      fetchClientes()
    } catch {
      toast.error('Error al actualizar el estado')
    }
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)

  return (
    <div className="relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">Gestión de clientes</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Clientes</h1>
          <div className="h-px w-16 bg-gradient-to-r from-green-400 to-transparent mt-3" />
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-[200px]">
            <SearchBar value={search} onChange={handleSearch} placeholder="Buscar por nombre o email..." />
          </div>
          <Select value={statusFilter} onValueChange={handleStatusFilter}>
            <SelectTrigger className="w-auto">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todos los estados</SelectItem>
              <SelectItem value="true">Activo</SelectItem>
              <SelectItem value="false">Inactivo</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={handleCategoryFilter}>
            <SelectTrigger className="w-auto">
              <SelectValue placeholder="Categoría" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todas las categorías</SelectItem>
              <SelectItem value="web">Web</SelectItem>
              <SelectItem value="mobile">Mobile</SelectItem>
              <SelectItem value="design">Diseño</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-14 animate-pulse rounded-2xl bg-white/5" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-white/8">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/8 bg-[#111111]">
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-widest text-gray-500">Cliente</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-widest text-gray-500">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-widest text-gray-500">Servicio</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-widest text-gray-500">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {clientes.length === 0 ? (
                  <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-600">No se encontraron clientes</td></tr>
                ) : clientes.map((cliente) => (
                  <tr key={cliente.clientId} onClick={() => setSelected(cliente)}
                    className="cursor-pointer hover:bg-white/[0.03] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-400/10 text-green-400 text-xs font-bold">
                          {getInitials(cliente.firstName, cliente.lastName)}
                        </div>
                        <span className="text-white font-medium">{cliente.firstName} {cliente.lastName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-400">{cliente.email}</td>
                    <td className="px-4 py-3 text-gray-400">{cliente.solicitud?.serviceCategory ?? '—'}</td>
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <button onClick={() => toggleStatus(cliente)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                          cliente.statusCliente ? 'bg-green-400/10 text-green-400 hover:bg-green-400/20' : 'bg-white/5 text-gray-500 hover:bg-white/10'
                        }`}>
                        <span className={`size-1.5 rounded-full ${cliente.statusCliente ? 'bg-green-400' : 'bg-white/30'}`} />
                        {cliente.statusCliente ? 'Activo' : 'Inactivo'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <Pagination currentPage={page} totalPages={totalPages} totalItems={total} pageSize={PAGE_SIZE} onPageChange={setPage} />
        )}

        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setSelected(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-2xl border border-white/8 bg-[#0f0f0f] p-6 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-400/10 text-green-400 text-sm font-bold">
                    {getInitials(selected.firstName, selected.lastName)}
                  </div>
                  <h2 className="text-lg font-bold text-white">Detalle del cliente</h2>
                </div>
                <button onClick={() => setSelected(null)} className="text-gray-500 hover:text-white text-xl leading-none transition-colors">✕</button>
              </div>
              <div className="space-y-2 text-sm">
                <Row label="Nombre" value={`${selected.firstName} ${selected.lastName}`} />
                <Row label="Email" value={selected.email} />
                <Row label="Estado" value={selected.statusCliente ? 'Activo' : 'Inactivo'} />
                {selected.solicitud && (
                  <>
                    <div className="border-t border-white/8 pt-3 mt-3">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Solicitud</p>
                    </div>
                    <Row label="Categoría" value={selected.solicitud.serviceCategory} />
                    <Row label="Servicio" value={selected.solicitud.servicie} />
                    <Row label="Proyecto" value={selected.solicitud.titleProyect} />
                    <Row label="Descripción" value={selected.solicitud.descriptionProyect} />
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <span className="w-24 shrink-0 text-gray-500">{label}:</span>
      <span className="text-gray-300 break-words">{value}</span>
    </div>
  )
}
