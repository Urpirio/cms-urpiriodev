'use client'

import { useState, useRef } from 'react'
import { motion } from 'motion/react'
import { useAdminCRUD } from '@/components/components - globales/hooks/useAdminCRUD'
import { DataTable, ColumnDef } from '@/components/components - globales/lib - UI personalizada/DataTable'
import { FormModal } from '@/components/components - globales/lib - UI personalizada/FormModal'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { FormProyecto } from '@/components/components - admin/cps - proyectos-web/cps/FormProyecto'
import { ProyectoWeb } from '@/types'
import { HiOutlinePlus } from 'react-icons/hi2'

type FormValues = {
  title: string
  description: string
  image_url?: string | null
  link_githud?: string | null
  link_proyect?: string | null
  client_id?: string | null
  technology: { name: string }[]
}

const primaryBtn = 'flex items-center gap-2 px-5 py-2.5 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300'

function LoadingSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-12 animate-pulse rounded-2xl bg-white/5" />
      ))}
    </div>
  )
}

export default function ProyectosWebPage() {
  const { data, loading, create, update, remove } = useAdminCRUD<ProyectoWeb>('proyectos-web')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<ProyectoWeb | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ProyectoWeb | null>(null)
  const [formSubmitting, setFormSubmitting] = useState(false)
  const submitBtnRef = useRef<HTMLButtonElement>(null)

  const columns: ColumnDef<ProyectoWeb & Record<string, unknown>>[] = [
    { key: 'title', header: 'Título' },
    {
      key: 'description',
      header: 'Descripción',
      render: (item) => <span className="line-clamp-2 max-w-xs text-gray-400">{(item as ProyectoWeb).description}</span>,
    },
    {
      key: 'technology',
      header: 'Tecnologías',
      render: (item) => (
        <div className="flex flex-wrap gap-1">
          {(item as ProyectoWeb).technology?.length > 0 ? (
            (item as ProyectoWeb).technology.map((t, i) => (
              <span key={i} className="rounded-xl bg-green-400/10 px-2.5 py-0.5 text-xs text-green-400 font-medium">{t.name}</span>
            ))
          ) : <span className="text-gray-600 text-xs">—</span>}
        </div>
      ),
    },
  ]

  const handleFormSubmit = async (formData: FormValues) => {
    setFormSubmitting(true)
    try {
      if (editingItem) { await update(editingItem.id, formData) } else { await create(formData) }
      setModalOpen(false); setEditingItem(null)
    } finally { setFormSubmitting(false) }
  }

  return (
    <div className="relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">Gestión de portafolio</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white">Proyectos Web</h1>
            <div className="h-px w-16 bg-gradient-to-r from-green-400 to-transparent mt-3" />
          </div>
          <button onClick={() => { setEditingItem(null); setModalOpen(true) }} className={primaryBtn}>
            <HiOutlinePlus className="w-4 h-4" /> Nuevo proyecto
          </button>
        </div>

        {loading ? <LoadingSkeleton /> : (
          <DataTable<ProyectoWeb & Record<string, unknown>>
            columns={columns} data={data as (ProyectoWeb & Record<string, unknown>)[]} searchKey="title"
            onEdit={(item) => { setEditingItem(item as ProyectoWeb); setModalOpen(true) }}
            onDelete={(item) => setDeleteTarget(item as ProyectoWeb)} />
        )}

        <FormModal title={editingItem ? 'Editar proyecto web' : 'Nuevo proyecto web'} open={modalOpen}
          onClose={() => { setModalOpen(false); setEditingItem(null) }}
          onSubmit={() => submitBtnRef.current?.click()} loading={formSubmitting}>
          <FormProyecto key={editingItem?.id ?? 'new'} type="web"
            defaultValues={editingItem ? { title: editingItem.title, description: editingItem.description, image_url: editingItem.image_url, link_githud: editingItem.link_githud, link_proyect: editingItem.link_proyect, client_id: editingItem.client_id, technology: editingItem.technology ?? [] } : undefined}
            onSubmit={handleFormSubmit} loading={formSubmitting} submitRef={submitBtnRef} />
        </FormModal>

        <ConfirmDialog open={!!deleteTarget} title="¿Eliminar proyecto?"
          description={`Se eliminará "${deleteTarget?.title}" de forma permanente.`}
          onConfirm={async () => { if (deleteTarget) { await remove(deleteTarget.id); setDeleteTarget(null) } }}
          onCancel={() => setDeleteTarget(null)} />
      </motion.div>
    </div>
  )
}
