'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { RefObject } from 'react'
import { FormField } from '@/components/components - globales/lib - UI personalizada/FormField'

const formSchema = z.object({
  title: z.string().min(1, 'El título es obligatorio'),
  description: z.string().min(1, 'La descripción es obligatoria'),
  category: z.number().min(1, 'La categoría es obligatoria'),
})

type FormValues = z.infer<typeof formSchema>

interface FormBlogProps {
  defaultValues?: Partial<FormValues>
  onSubmit: (data: FormValues) => void | Promise<void>
  loading?: boolean
  submitRef?: RefObject<HTMLButtonElement | null>
}

export function FormBlog({ defaultValues, onSubmit, loading = false, submitRef }: FormBlogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '', description: '', category: 1, ...defaultValues },
    mode: 'onChange',
  })

  const title = watch('title')
  const description = watch('description')
  const category = watch('category')

  const inputClass = 'w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField label="Título" error={errors.title?.message} isValid={!!title && !errors.title} required>
        <input {...register('title')} placeholder="Título de la publicación" className={inputClass} />
      </FormField>

      <FormField label="Descripción" error={errors.description?.message} isValid={!!description && !errors.description} required>
        <div className="space-y-1">
          <textarea
            {...register('description')}
            rows={4}
            placeholder="Descripción de la publicación"
            className={`${inputClass} resize-none`}
          />
          <p className="text-xs text-gray-500">{description?.length ?? 0} caracteres</p>
        </div>
      </FormField>

      <FormField label="Categoría" error={errors.category?.message} isValid={!!category && !errors.category} required>
        <input {...register('category', { valueAsNumber: true })} type="number" min={1} placeholder="Número de categoría" className={inputClass} />
      </FormField>

      <button
        ref={submitRef}
        type="submit"
        disabled={loading}
        className={submitRef ? 'hidden' : 'w-full px-6 py-3 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100'}
      >
        {loading ? 'Guardando...' : 'Guardar'}
      </button>
    </form>
  )
}
