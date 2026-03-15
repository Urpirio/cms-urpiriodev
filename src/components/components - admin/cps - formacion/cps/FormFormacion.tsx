'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { RefObject } from 'react'
import { FormField } from '@/components/components - globales/lib - UI personalizada/FormField'

// ─── Schema ────────────────────────────────────────────────────────────────

const formSchema = z.object({
  titulo: z.string().min(1, 'El título es obligatorio'),
  subtitulo: z.string().min(1, 'El subtítulo es obligatorio'),
  institucion: z.string().min(1, 'La institución es obligatoria'),
  periodo: z.string().min(1, 'El período es obligatorio'),
  badge: z.string().optional(),
  badge_highlight: z.boolean(),
  descripcion: z.string().min(1, 'La descripción es obligatoria'),
  sort_order: z.number().int('Debe ser un entero'),
})

type FormValues = z.infer<typeof formSchema>

// ─── Props ─────────────────────────────────────────────────────────────────

interface FormFormacionProps {
  defaultValues?: Partial<FormValues>
  onSubmit: (data: FormValues) => void | Promise<void>
  loading?: boolean
  submitRef?: RefObject<HTMLButtonElement | null>
}

// ─── Classes ───────────────────────────────────────────────────────────────

const inputClass = 'w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200'
const submitBtnClass = 'w-full px-6 py-3 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100'

// ─── Component ─────────────────────────────────────────────────────────────

export function FormFormacion({ defaultValues, onSubmit, loading = false, submitRef }: FormFormacionProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      titulo: '',
      subtitulo: '',
      institucion: '',
      periodo: '',
      badge: '',
      badge_highlight: false,
      descripcion: '',
      sort_order: 0,
      ...defaultValues,
    },
    mode: 'onChange',
  })

  const titulo = watch('titulo')
  const subtitulo = watch('subtitulo')
  const institucion = watch('institucion')
  const periodo = watch('periodo')
  const badge = watch('badge')
  const descripcion = watch('descripcion')
  const sort_order = watch('sort_order')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField label="Título" error={errors.titulo?.message} isValid={!!titulo && !errors.titulo} required>
        <input {...register('titulo')} placeholder="Ej: Ingeniería de Sistemas" className={inputClass} />
      </FormField>

      <FormField label="Subtítulo" error={errors.subtitulo?.message} isValid={!!subtitulo && !errors.subtitulo} required>
        <input {...register('subtitulo')} placeholder="Ej: Bachiller" className={inputClass} />
      </FormField>

      <FormField label="Institución" error={errors.institucion?.message} isValid={!!institucion && !errors.institucion} required>
        <input {...register('institucion')} placeholder="Nombre de la institución" className={inputClass} />
      </FormField>

      <FormField label="Período" error={errors.periodo?.message} isValid={!!periodo && !errors.periodo} required>
        <input {...register('periodo')} placeholder="Ej: 2018 – 2023" className={inputClass} />
      </FormField>

      <FormField label="Badge (opcional)" error={undefined} isValid={!!badge}>
        <input {...register('badge')} placeholder="Ej: Graduado con honores" className={inputClass} />
      </FormField>

      <div className="flex items-center gap-2">
        <input
          {...register('badge_highlight')}
          type="checkbox"
          id="badge_highlight"
          className="size-4 rounded border-white/10 bg-[#0d0d0d] accent-green-400"
        />
        <label htmlFor="badge_highlight" className="text-sm text-gray-400">
          Destacar badge
        </label>
      </div>

      <FormField label="Descripción" error={errors.descripcion?.message} isValid={!!descripcion && !errors.descripcion} required>
        <div className="space-y-1">
          <textarea
            {...register('descripcion')}
            rows={3}
            placeholder="Descripción de la formación"
            className={`${inputClass} resize-none`}
          />
          <p className="text-xs text-gray-500">{descripcion?.length ?? 0} caracteres</p>
        </div>
      </FormField>

      <FormField label="Orden" error={errors.sort_order?.message} isValid={sort_order !== undefined && !errors.sort_order}>
        <input {...register('sort_order', { valueAsNumber: true })} type="number" placeholder="0" className={inputClass} />
      </FormField>

      <button
        ref={submitRef}
        type="submit"
        disabled={loading}
        className={submitRef ? 'hidden' : submitBtnClass}
      >
        {loading ? 'Guardando...' : 'Guardar'}
      </button>
    </form>
  )
}
