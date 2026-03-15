'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { RefObject } from 'react'
import { FormField } from '@/components/components - globales/lib - UI personalizada/FormField'

// ─── Schema ────────────────────────────────────────────────────────────────

const formSchema = z.object({
  idioma: z.string().min(1, 'El idioma es obligatorio'),
  nivel: z.string().min(1, 'El nivel es obligatorio'),
  porcentaje: z.number().int('Debe ser un entero').min(0, 'El porcentaje mínimo es 0').max(100, 'El porcentaje máximo es 100'),
  sort_order: z.number().int('Debe ser un entero'),
})

type FormValues = z.infer<typeof formSchema>

// ─── Props ─────────────────────────────────────────────────────────────────

interface FormIdiomaProps {
  defaultValues?: Partial<FormValues>
  onSubmit: (data: FormValues) => void | Promise<void>
  loading?: boolean
  submitRef?: RefObject<HTMLButtonElement | null>
}

// ─── Classes ───────────────────────────────────────────────────────────────

const inputClass = 'w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200'
const submitBtnClass = 'w-full px-6 py-3 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100'

// ─── Component ─────────────────────────────────────────────────────────────

export function FormIdioma({ defaultValues, onSubmit, loading = false, submitRef }: FormIdiomaProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      idioma: '',
      nivel: '',
      porcentaje: 0,
      sort_order: 0,
      ...defaultValues,
    },
    mode: 'onChange',
  })

  const idioma = watch('idioma')
  const nivel = watch('nivel')
  const porcentaje = watch('porcentaje')
  const sort_order = watch('sort_order')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField label="Idioma" error={errors.idioma?.message} isValid={!!idioma && !errors.idioma} required>
        <input {...register('idioma')} placeholder="Ej: Español, Inglés" className={inputClass} />
      </FormField>

      <FormField label="Nivel" error={errors.nivel?.message} isValid={!!nivel && !errors.nivel} required>
        <input {...register('nivel')} placeholder="Ej: Nativo, Avanzado, Intermedio" className={inputClass} />
      </FormField>

      <FormField label="Porcentaje (0–100)" error={errors.porcentaje?.message} isValid={porcentaje !== undefined && !errors.porcentaje} required>
        <div className="space-y-2">
          <input
            {...register('porcentaje', { valueAsNumber: true })}
            type="number"
            min={0}
            max={100}
            placeholder="Ej: 85"
            className={inputClass}
          />
          <div className="h-1.5 w-full rounded-full bg-white/10">
            <div
              className="h-1.5 rounded-full bg-green-400 transition-all duration-300"
              style={{ width: `${Math.min(Math.max(Number(porcentaje) || 0, 0), 100)}%` }}
            />
          </div>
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
