'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { RefObject } from 'react'
import { FormField } from '@/components/components - globales/lib - UI personalizada/FormField'

// ─── Schema ────────────────────────────────────────────────────────────────

const formSchema = z.object({
  value: z.string().min(1, 'El valor es obligatorio'),
  label: z.string().min(1, 'La etiqueta es obligatoria'),
  sort_order: z.number().int('Debe ser un entero'),
})

type FormValues = z.infer<typeof formSchema>

// ─── Props ─────────────────────────────────────────────────────────────────

interface FormStatProps {
  defaultValues?: Partial<FormValues>
  onSubmit: (data: FormValues) => void | Promise<void>
  loading?: boolean
  submitRef?: RefObject<HTMLButtonElement | null>
}

// ─── Classes ───────────────────────────────────────────────────────────────

const inputClass = 'w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200'
const submitBtnClass = 'w-full px-6 py-3 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100'

// ─── Component ─────────────────────────────────────────────────────────────

export function FormStat({ defaultValues, onSubmit, loading = false, submitRef }: FormStatProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      value: '',
      label: '',
      sort_order: 0,
      ...defaultValues,
    },
    mode: 'onChange',
  })

  const value = watch('value')
  const label = watch('label')
  const sort_order = watch('sort_order')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField label="Valor" error={errors.value?.message} isValid={!!value && !errors.value} required>
        <input {...register('value')} placeholder="Ej: 50+" className={inputClass} />
      </FormField>

      <FormField label="Etiqueta" error={errors.label?.message} isValid={!!label && !errors.label} required>
        <input {...register('label')} placeholder="Ej: Proyectos completados" className={inputClass} />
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
