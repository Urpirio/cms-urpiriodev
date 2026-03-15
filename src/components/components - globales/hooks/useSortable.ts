import { useState, useRef } from 'react'
import { DragEndEvent } from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import toast from 'react-hot-toast'
import { apiPut } from '@/lib/api-client'

interface UseSortableReturn<T> {
  items: T[]
  setItems: (items: T[]) => void
  handleDragEnd: (event: DragEndEvent) => void
  saveOrder: () => Promise<void>
}

export function useSortable<T extends { id: number; sort_order: number }>(
  endpoint: string
): UseSortableReturn<T> {
  const [items, setItemsState] = useState<T[]>([])
  const previousItems = useRef<T[]>([])

  const setItems = (newItems: T[]) => {
    previousItems.current = newItems
    setItemsState(newItems)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over || active.id === over.id) return

    setItemsState((current) => {
      const oldIndex = current.findIndex((item) => item.id === active.id)
      const newIndex = current.findIndex((item) => item.id === over.id)

      const reordered = arrayMove(current, oldIndex, newIndex)

      return reordered.map((item, index) => ({
        ...item,
        sort_order: index + 1,
      }))
    })
  }

  const saveOrder = async () => {
    try {
      await apiPut(`/api/admin/${endpoint}`, items)
      previousItems.current = items
    } catch {
      setItemsState(previousItems.current)
      toast.error('Error al guardar el orden. Se ha revertido al orden anterior.')
    }
  }

  return { items, setItems, handleDragEnd, saveOrder }
}
