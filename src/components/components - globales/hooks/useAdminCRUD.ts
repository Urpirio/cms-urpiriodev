'use client'

import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { apiGet, apiPost, apiPut, apiDelete } from '@/lib/api-client'

interface UseAdminCRUDReturn<T> {
  data: T[]
  loading: boolean
  error: string | null
  fetchAll: () => Promise<void>
  create: (payload: Partial<T>) => Promise<void>
  update: (id: number, payload: Partial<T>) => Promise<void>
  remove: (id: number) => Promise<void>
}

export function useAdminCRUD<T>(endpoint: string): UseAdminCRUDReturn<T> {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await apiGet<T[]>(`/api/admin/${endpoint}`)
      setData(result)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al cargar los datos'
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }, [endpoint])

  const create = useCallback(async (payload: Partial<T>) => {
    setLoading(true)
    setError(null)
    try {
      await apiPost(`/api/admin/${endpoint}`, payload)
      toast.success('Creado correctamente')
      await fetchAll()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al crear'
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }, [endpoint, fetchAll])

  const update = useCallback(async (id: number, payload: Partial<T>) => {
    setLoading(true)
    setError(null)
    try {
      await apiPut(`/api/admin/${endpoint}`, { id, ...payload })
      toast.success('Actualizado correctamente')
      await fetchAll()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al actualizar'
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }, [endpoint, fetchAll])

  const remove = useCallback(async (id: number) => {
    setLoading(true)
    setError(null)
    try {
      await apiDelete(`/api/admin/${endpoint}`, { id })
      toast.success('Eliminado correctamente')
      await fetchAll()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al eliminar'
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }, [endpoint, fetchAll])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  return { data, loading, error, fetchAll, create, update, remove }
}
