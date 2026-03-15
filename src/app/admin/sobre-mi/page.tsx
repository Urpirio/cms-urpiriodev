'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useAdminCRUD } from '@/components/components - globales/hooks/useAdminCRUD'
import { DataTable, ColumnDef } from '@/components/components - globales/lib - UI personalizada/DataTable'
import { FormModal } from '@/components/components - globales/lib - UI personalizada/FormModal'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { FormStat } from '@/components/components - admin/cps - estadisticas/cps/FormStat'
import { FormExperiencia } from '@/components/components - admin/cps - experiencia/cps/FormExperiencia'
import { FormFormacion } from '@/components/components - admin/cps - formacion/cps/FormFormacion'
import { FormIdioma } from '@/components/components - admin/cps - idiomas/cps/FormIdioma'
import { FormCertificado } from '@/components/components - admin/cps - formacion/cps/FormCertificado'
import { HiOutlinePlus } from 'react-icons/hi2'
import {
  PortfolioStat,
  ExperienciaLaboral,
  FormacionAcademica,
  Idioma,
  Certificado,
} from '@/types'

// ─── Shared ──────────────────────────────────────────────────────────────────

const primaryBtn =
  'flex items-center gap-2 px-5 py-2.5 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300'

// ─── Stats Tab ───────────────────────────────────────────────────────────────

function StatsTab() {
  const { data, loading, create, update, remove } = useAdminCRUD<PortfolioStat>('portfolio-stats')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<PortfolioStat | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<PortfolioStat | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const submitRef = useRef<HTMLButtonElement>(null)

  const columns: ColumnDef<PortfolioStat & Record<string, unknown>>[] = [
    { key: 'value', header: 'Valor' },
    { key: 'label', header: 'Etiqueta' },
    { key: 'sort_order', header: 'Orden' },
  ]

  const handleSubmit = async (formData: { value: string; label: string; sort_order: number }) => {
    setSubmitting(true)
    try {
      if (editing) { await update(editing.id, formData) } else { await create(formData) }
      setModalOpen(false); setEditing(null)
    } finally { setSubmitting(false) }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={() => { setEditing(null); setModalOpen(true) }} className={primaryBtn}>
          <HiOutlinePlus className="w-4 h-4" /> Nuevo stat
        </button>
      </div>
      {loading ? <TabSkeleton /> : (
        <DataTable<PortfolioStat & Record<string, unknown>>
          columns={columns}
          data={data as (PortfolioStat & Record<string, unknown>)[]}
          searchKey="label"
          onEdit={(item) => { setEditing(item as PortfolioStat); setModalOpen(true) }}
          onDelete={(item) => setDeleteTarget(item as PortfolioStat)}
        />
      )}
      <FormModal title={editing ? 'Editar stat' : 'Nuevo stat'} open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null) }}
        onSubmit={() => submitRef.current?.click()} loading={submitting}>
        <FormStat key={editing?.id ?? 'new'}
          defaultValues={editing ? { value: editing.value, label: editing.label, sort_order: editing.sort_order } : undefined}
          onSubmit={handleSubmit} loading={submitting} submitRef={submitRef} />
      </FormModal>
      <ConfirmDialog open={!!deleteTarget} title="¿Eliminar stat?"
        description={`Se eliminará "${deleteTarget?.label}" de forma permanente.`}
        onConfirm={async () => { if (deleteTarget) { await remove(deleteTarget.id); setDeleteTarget(null) } }}
        onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}

// ─── Experiencia Tab ─────────────────────────────────────────────────────────

function ExperienciaTab() {
  const { data, loading, create, update, remove } = useAdminCRUD<ExperienciaLaboral>('experiencia-laboral')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<ExperienciaLaboral | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ExperienciaLaboral | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const submitRef = useRef<HTMLButtonElement>(null)

  const columns: ColumnDef<ExperienciaLaboral & Record<string, unknown>>[] = [
    { key: 'empresa', header: 'Empresa' },
    { key: 'rol', header: 'Rol' },
    { key: 'periodo', header: 'Período' },
    { key: 'tipo', header: 'Tipo' },
  ]

  const handleSubmit = async (formData: Omit<ExperienciaLaboral, 'id'>) => {
    setSubmitting(true)
    try {
      if (editing) { await update(editing.id, formData) } else { await create(formData) }
      setModalOpen(false); setEditing(null)
    } finally { setSubmitting(false) }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={() => { setEditing(null); setModalOpen(true) }} className={primaryBtn}>
          <HiOutlinePlus className="w-4 h-4" /> Nueva experiencia
        </button>
      </div>
      {loading ? <TabSkeleton /> : (
        <DataTable<ExperienciaLaboral & Record<string, unknown>>
          columns={columns}
          data={data as (ExperienciaLaboral & Record<string, unknown>)[]}
          searchKey="empresa"
          onEdit={(item) => { setEditing(item as ExperienciaLaboral); setModalOpen(true) }}
          onDelete={(item) => setDeleteTarget(item as ExperienciaLaboral)}
        />
      )}
      <FormModal title={editing ? 'Editar experiencia' : 'Nueva experiencia'} open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null) }}
        onSubmit={() => submitRef.current?.click()} loading={submitting}>
        <FormExperiencia key={editing?.id ?? 'new'}
          defaultValues={editing ?? undefined}
          onSubmit={handleSubmit} loading={submitting} submitRef={submitRef} />
      </FormModal>
      <ConfirmDialog open={!!deleteTarget} title="¿Eliminar experiencia?"
        description={`Se eliminará "${deleteTarget?.empresa}" de forma permanente.`}
        onConfirm={async () => { if (deleteTarget) { await remove(deleteTarget.id); setDeleteTarget(null) } }}
        onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}

// ─── Formación Tab ────────────────────────────────────────────────────────────

function FormacionTab() {
  const { data, loading, create, update, remove } = useAdminCRUD<FormacionAcademica>('formacion-academica')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<FormacionAcademica | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<FormacionAcademica | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const submitRef = useRef<HTMLButtonElement>(null)

  const columns: ColumnDef<FormacionAcademica & Record<string, unknown>>[] = [
    { key: 'titulo', header: 'Título' },
    { key: 'institucion', header: 'Institución' },
    { key: 'periodo', header: 'Período' },
  ]

  const handleSubmit = async (formData: Omit<FormacionAcademica, 'id'>) => {
    setSubmitting(true)
    try {
      if (editing) { await update(editing.id, formData) } else { await create(formData) }
      setModalOpen(false); setEditing(null)
    } finally { setSubmitting(false) }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={() => { setEditing(null); setModalOpen(true) }} className={primaryBtn}>
          <HiOutlinePlus className="w-4 h-4" /> Nueva formación
        </button>
      </div>
      {loading ? <TabSkeleton /> : (
        <DataTable<FormacionAcademica & Record<string, unknown>>
          columns={columns}
          data={data as (FormacionAcademica & Record<string, unknown>)[]}
          searchKey="titulo"
          onEdit={(item) => { setEditing(item as FormacionAcademica); setModalOpen(true) }}
          onDelete={(item) => setDeleteTarget(item as FormacionAcademica)}
        />
      )}
      <FormModal title={editing ? 'Editar formación' : 'Nueva formación'} open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null) }}
        onSubmit={() => submitRef.current?.click()} loading={submitting}>
        <FormFormacion key={editing?.id ?? 'new'}
          defaultValues={editing ? { ...editing, badge: editing.badge ?? undefined } : undefined}
          onSubmit={(d) => handleSubmit({ ...d, badge: d.badge ?? null })}
          loading={submitting} submitRef={submitRef} />
      </FormModal>
      <ConfirmDialog open={!!deleteTarget} title="¿Eliminar formación?"
        description={`Se eliminará "${deleteTarget?.titulo}" de forma permanente.`}
        onConfirm={async () => { if (deleteTarget) { await remove(deleteTarget.id); setDeleteTarget(null) } }}
        onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}

// ─── Idiomas Tab ──────────────────────────────────────────────────────────────

function IdiomasTab() {
  const { data, loading, create, update, remove } = useAdminCRUD<Idioma>('idiomas')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Idioma | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Idioma | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const submitRef = useRef<HTMLButtonElement>(null)

  const columns: ColumnDef<Idioma & Record<string, unknown>>[] = [
    { key: 'idioma', header: 'Idioma' },
    { key: 'nivel', header: 'Nivel' },
    { key: 'porcentaje', header: '%', render: (item) => <span>{(item as Idioma).porcentaje}%</span> },
  ]

  const handleSubmit = async (formData: Omit<Idioma, 'id'>) => {
    setSubmitting(true)
    try {
      if (editing) { await update(editing.id, formData) } else { await create(formData) }
      setModalOpen(false); setEditing(null)
    } finally { setSubmitting(false) }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={() => { setEditing(null); setModalOpen(true) }} className={primaryBtn}>
          <HiOutlinePlus className="w-4 h-4" /> Nuevo idioma
        </button>
      </div>
      {loading ? <TabSkeleton /> : (
        <DataTable<Idioma & Record<string, unknown>>
          columns={columns}
          data={data as (Idioma & Record<string, unknown>)[]}
          searchKey="idioma"
          onEdit={(item) => { setEditing(item as Idioma); setModalOpen(true) }}
          onDelete={(item) => setDeleteTarget(item as Idioma)}
        />
      )}
      <FormModal title={editing ? 'Editar idioma' : 'Nuevo idioma'} open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null) }}
        onSubmit={() => submitRef.current?.click()} loading={submitting}>
        <FormIdioma key={editing?.id ?? 'new'}
          defaultValues={editing ?? undefined}
          onSubmit={handleSubmit} loading={submitting} submitRef={submitRef} />
      </FormModal>
      <ConfirmDialog open={!!deleteTarget} title="¿Eliminar idioma?"
        description={`Se eliminará "${deleteTarget?.idioma}" de forma permanente.`}
        onConfirm={async () => { if (deleteTarget) { await remove(deleteTarget.id); setDeleteTarget(null) } }}
        onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}

// ─── Certificados Tab ─────────────────────────────────────────────────────────

function CertificadosTab() {
  const { data, loading, create, update, remove } = useAdminCRUD<Certificado>('certificados')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Certificado | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Certificado | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const submitRef = useRef<HTMLButtonElement>(null)

  const columns: ColumnDef<Certificado & Record<string, unknown>>[] = [
    { key: 'nombre', header: 'Nombre' },
    { key: 'entidad', header: 'Entidad' },
    { key: 'fecha', header: 'Fecha' },
    { key: 'categoria', header: 'Categoría' },
  ]

  const handleSubmit = async (formData: Omit<Certificado, 'id'>) => {
    setSubmitting(true)
    try {
      if (editing) { await update(editing.id, formData) } else { await create(formData) }
      setModalOpen(false); setEditing(null)
    } finally { setSubmitting(false) }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={() => { setEditing(null); setModalOpen(true) }} className={primaryBtn}>
          <HiOutlinePlus className="w-4 h-4" /> Nuevo certificado
        </button>
      </div>
      {loading ? <TabSkeleton /> : (
        <DataTable<Certificado & Record<string, unknown>>
          columns={columns}
          data={data as (Certificado & Record<string, unknown>)[]}
          searchKey="nombre"
          onEdit={(item) => { setEditing(item as Certificado); setModalOpen(true) }}
          onDelete={(item) => setDeleteTarget(item as Certificado)}
        />
      )}
      <FormModal title={editing ? 'Editar certificado' : 'Nuevo certificado'} open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null) }}
        onSubmit={() => submitRef.current?.click()} loading={submitting}>
        <FormCertificado key={editing?.id ?? 'new'}
          defaultValues={editing ?? undefined}
          onSubmit={handleSubmit} loading={submitting} submitRef={submitRef} />
      </FormModal>
      <ConfirmDialog open={!!deleteTarget} title="¿Eliminar certificado?"
        description={`Se eliminará "${deleteTarget?.nombre}" de forma permanente.`}
        onConfirm={async () => { if (deleteTarget) { await remove(deleteTarget.id); setDeleteTarget(null) } }}
        onCancel={() => setDeleteTarget(null)} />
    </div>
  )
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function TabSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-12 animate-pulse rounded-2xl bg-white/5" />
      ))}
    </div>
  )
}

// ─── Tabs config ──────────────────────────────────────────────────────────────

type TabKey = 'stats' | 'experiencia' | 'formacion' | 'idiomas' | 'certificados'

const TABS: { key: TabKey; label: string }[] = [
  { key: 'stats', label: 'Stats' },
  { key: 'experiencia', label: 'Experiencia' },
  { key: 'formacion', label: 'Formación' },
  { key: 'idiomas', label: 'Idiomas' },
  { key: 'certificados', label: 'Certificados' },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SobreMiPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('stats')

  return (
    <div className="relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-20 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative space-y-8"
      >
        {/* Header */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
            Gestión de perfil
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Sobre Mí</h1>
          <div className="h-px w-16 bg-gradient-to-r from-green-400 to-transparent mt-3" />
        </div>

        {/* Custom tabs */}
        <div>
          <div className="flex items-center gap-1 border-b border-white/8 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-all duration-200 ${
                  activeTab === tab.key
                    ? 'text-white border-green-400'
                    : 'text-gray-500 border-transparent hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'stats' && <StatsTab />}
                {activeTab === 'experiencia' && <ExperienciaTab />}
                {activeTab === 'formacion' && <FormacionTab />}
                {activeTab === 'idiomas' && <IdiomasTab />}
                {activeTab === 'certificados' && <CertificadosTab />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
