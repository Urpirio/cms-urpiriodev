'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { RefObject } from 'react'
import { FormField } from '@/components/components - globales/lib - UI personalizada/FormField'

// ─── Schema ────────────────────────────────────────────────────────────────

const formSchema = z.object({
  nameTechnology: z.string().min(1, 'El nombre es obligatorio'),
  descriptionTechnology: z.string().min(1, 'La descripción es obligatoria'),
  categoryService: z.string().min(1, 'La categoría de servicio es obligatoria'),
})

type FormValues = z.infer<typeof formSchema>

// ─── Props ─────────────────────────────────────────────────────────────────

interface FormTecnologiaProps {
  defaultValues?: Partial<FormValues>
  onSubmit: (data: FormValues) => void | Promise<void>
  loading?: boolean
  submitRef?: RefObject<HTMLButtonElement | null>
}

// ─── Classes ───────────────────────────────────────────────────────────────

const inputClass = 'w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200'
const submitBtnClass = 'w-full px-6 py-3 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100'

// ─── Component ─────────────────────────────────────────────────────────────

export function FormTecnologia({ defaultValues, onSubmit, loading = false, submitRef }: FormTecnologiaProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nameTechnology: '',
      descriptionTechnology: '',
      categoryService: '',
      ...defaultValues,
    },
    mode: 'onChange',
  })

  const nameTechnology = watch('nameTechnology')
  const descriptionTechnology = watch('descriptionTechnology')
  const categoryService = watch('categoryService')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField label="Nombre" error={errors.nameTechnology?.message} isValid={!!nameTechnology && !errors.nameTechnology} required>
        <input {...register('nameTechnology')} placeholder="Nombre de la tecnología" className={inputClass} />
      </FormField>

      <FormField label="Descripción" error={errors.descriptionTechnology?.message} isValid={!!descriptionTechnology && !errors.descriptionTechnology} required>
        <div className="space-y-1">
          <textarea
            {...register('descriptionTechnology')}
            rows={4}
            placeholder="Descripción de la tecnología"
            className={`${inputClass} resize-none`}
          />
          <p className="text-xs text-gray-500">{descriptionTechnology?.length ?? 0} caracteres</p>
        </div>
      </FormField>

      <FormField label="Categoría de servicio" error={errors.categoryService?.message} isValid={!!categoryService && !errors.categoryService} required>
        <input {...register('categoryService')} placeholder="Ej: Frontend, Backend, DevOps" className={inputClass} />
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
