'use client'

import { useState, useRef } from 'react'
import { motion } from 'motion/react'
import { useAdminCRUD } from '@/components/components - globales/hooks/useAdminCRUD'
import { DataTable, ColumnDef } from '@/components/components - globales/lib - UI personalizada/DataTable'
import { FormModal } from '@/components/components - globales/lib - UI personalizada/FormModal'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { FormBlog } from '@/components/components - admin/cps - blog/cps/FormBlog'
import { BlogPublicacion } from '@/types'
import { HiOutlinePlus } from 'react-icons/hi2'

type BlogFormValues = { title: string; description: string; category: number }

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

export default function BlogPage() {
  const { data: publicaciones, loading, create, update, remove } = useAdminCRUD<BlogPublicacion>('blog')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<BlogPublicacion | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<BlogPublicacion | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const submitRef = useRef<HTMLButtonElement>(null)

  const columns: ColumnDef<BlogPublicacion & Record<string, unknown>>[] = [
    { key: 'title', header: 'Título' },
    {
      key: 'description',
      header: 'Descripción',
      render: (item) => <span className="line-clamp-2 max-w-xs text-gray-400">{(item as BlogPublicacion).description}</span>,
    },
    { key: 'category', header: 'Categoría' },
    {
      key: 'created_at',
      header: 'Fecha',
      render: (item) => (
        <span className="text-gray-500">
          {new Date((item as BlogPublicacion).created_at).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
        </span>
      ),
    },
  ]

  const handleFormSubmit = async (formData: BlogFormValues) => {
    setSubmitting(true)
    try {
      if (editing) { await update(editing.id, formData) } else { await create(formData) }
      setModalOpen(false); setEditing(null)
    } finally { setSubmitting(false) }
  }

  return (
    <div className="relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">Gestión de contenido</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white">Blog</h1>
            <div className="h-px w-16 bg-gradient-to-r from-green-400 to-transparent mt-3" />
          </div>
          <button onClick={() => { setEditing(null); setModalOpen(true) }} className={primaryBtn}>
            <HiOutlinePlus className="w-4 h-4" /> Nueva publicación
          </button>
        </div>

        {loading ? <LoadingSkeleton /> : (
          <DataTable<BlogPublicacion & Record<string, unknown>>
            columns={columns} data={publicaciones as (BlogPublicacion & Record<string, unknown>)[]} searchKey="title"
            onEdit={(item) => { setEditing(item as BlogPublicacion); setModalOpen(true) }}
            onDelete={(item) => setDeleteTarget(item as BlogPublicacion)} />
        )}

        <FormModal title={editing ? 'Editar publicación' : 'Nueva publicación'} open={modalOpen}
          onClose={() => { setModalOpen(false); setEditing(null) }}
          onSubmit={() => submitRef.current?.click()} loading={submitting}>
          <FormBlog key={editing?.id ?? 'new'}
            defaultValues={editing ? { title: editing.title, description: editing.description, category: editing.category } : undefined}
            onSubmit={handleFormSubmit} loading={submitting} submitRef={submitRef} />
        </FormModal>

        <ConfirmDialog open={!!deleteTarget} title="¿Eliminar publicación?"
          description={`Se eliminará "${deleteTarget?.title}" de forma permanente.`}
          onConfirm={async () => { if (deleteTarget) { await remove(deleteTarget.id); setDeleteTarget(null) } }}
          onCancel={() => setDeleteTarget(null)} />
      </motion.div>
    </div>
  )
}
