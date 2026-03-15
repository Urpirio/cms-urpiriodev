'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'motion/react'
import { useAdminCRUD } from '@/components/components - globales/hooks/useAdminCRUD'
import { useSortable } from '@/components/components - globales/hooks/useSortable'
import { SortableList } from '@/components/components - globales/lib - UI personalizada/SortableList'
import { FormModal } from '@/components/components - globales/lib - UI personalizada/FormModal'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { FormPregunta } from '@/components/components - admin/cps - faq/cps/FormPregunta'
import { PreguntaFrecuente } from '@/types'
import { HiOutlinePlus } from 'react-icons/hi2'

const primaryBtn = 'flex items-center gap-2 px-5 py-2.5 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300'
const ghostBtn = 'flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300'

export default function FaqPage() {
  const { data, loading, create, update, remove } = useAdminCRUD<PreguntaFrecuente>('preguntas-frecuentes')
  const { items, setItems, saveOrder } = useSortable<PreguntaFrecuente>('preguntas-frecuentes')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<PreguntaFrecuente | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<PreguntaFrecuente | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [savingOrder, setSavingOrder] = useState(false)
  const submitRef = useRef<HTMLButtonElement>(null)

  useEffect(() => { setItems(data) }, [data, setItems])

  const handleSubmit = async (formData: { pregunta: string; respuesta: string }) => {
    setSubmitting(true)
    try {
      if (editing) { await update(editing.id, formData) } else { await create(formData) }
      setModalOpen(false); setEditing(null)
    } finally { setSubmitting(false) }
  }

  const handleSaveOrder = async () => {
    setSavingOrder(true)
    try { await saveOrder() } finally { setSavingOrder(false) }
  }

  return (
    <div className="relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative space-y-6">

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">Gestión de contenido</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white">Preguntas Frecuentes</h1>
            <div className="h-px w-16 bg-gradient-to-r from-green-400 to-transparent mt-3" />
          </div>
          <div className="flex gap-2">
 
            <button onClick={() => { setEditing(null); setModalOpen(true) }} className={primaryBtn}>
              <HiOutlinePlus className="w-4 h-4" /> Nueva pregunta
            </button>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-2xl bg-white/5" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <p className="text-center text-sm text-gray-600 py-12">No hay preguntas frecuentes aún.</p>
        ) : (
          <SortableList<PreguntaFrecuente>
            items={items}
            onReorder={setItems}
            renderItem={(item) => (
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{item.pregunta}</p>
                  <p className="mt-0.5 text-xs text-gray-500 line-clamp-2">{item.respuesta}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => { setEditing(item); setModalOpen(true) }}
                    className="text-xs text-gray-500 hover:text-white transition-colors">Editar</button>
                  <button onClick={() => setDeleteTarget(item)}
                    className="text-xs text-red-400/70 hover:text-red-400 transition-colors">Eliminar</button>
                </div>
              </div>
            )}
          />
        )}

        <FormModal title={editing ? 'Editar pregunta' : 'Nueva pregunta'} open={modalOpen}
          onClose={() => { setModalOpen(false); setEditing(null) }}
          onSubmit={() => submitRef.current?.click()} loading={submitting}>
          <FormPregunta key={editing?.id ?? 'new'}
            defaultValues={editing ? { pregunta: editing.pregunta, respuesta: editing.respuesta } : undefined}
            onSubmit={handleSubmit} loading={submitting} submitRef={submitRef} />
        </FormModal>

        <ConfirmDialog open={!!deleteTarget} title="¿Eliminar pregunta?"
          description={`Se eliminará "${deleteTarget?.pregunta}" de forma permanente.`}
          onConfirm={async () => { if (deleteTarget) { await remove(deleteTarget.id); setDeleteTarget(null) } }}
          onCancel={() => setDeleteTarget(null)} />
      </motion.div>
    </div>
  )
}
