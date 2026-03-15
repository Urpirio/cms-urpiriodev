'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { RefObject } from 'react'
import { FormField } from '@/components/components - globales/lib - UI personalizada/FormField'

// ─── Schema ────────────────────────────────────────────────────────────────

const formSchema = z.object({
  pregunta: z.string().min(1, 'La pregunta es obligatoria'),
  respuesta: z.string().min(1, 'La respuesta es obligatoria'),
})

type FormValues = z.infer<typeof formSchema>

// ─── Props ─────────────────────────────────────────────────────────────────

interface FormPreguntaProps {
  defaultValues?: Partial<FormValues>
  onSubmit: (data: FormValues) => void | Promise<void>
  loading?: boolean
  submitRef?: RefObject<HTMLButtonElement | null>
}

// ─── Classes ───────────────────────────────────────────────────────────────

const inputClass = 'w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200'
const submitBtnClass = 'w-full px-6 py-3 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100'

// ─── Component ─────────────────────────────────────────────────────────────

export function FormPregunta({ defaultValues, onSubmit, loading = false, submitRef }: FormPreguntaProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pregunta: '',
      respuesta: '',
      ...defaultValues,
    },
    mode: 'onChange',
  })

  const pregunta = watch('pregunta')
  const respuesta = watch('respuesta')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField label="Pregunta" error={errors.pregunta?.message} isValid={!!pregunta && !errors.pregunta} required>
        <input
          {...register('pregunta')}
          placeholder="Ej: ¿Cuánto tiempo tarda un proyecto?"
          className={inputClass}
        />
      </FormField>

      <FormField label="Respuesta" error={errors.respuesta?.message} isValid={!!respuesta && !errors.respuesta} required>
        <div className="space-y-1">
          <textarea
            {...register('respuesta')}
            rows={4}
            placeholder="Escribe la respuesta aquí..."
            className={`${inputClass} resize-none`}
          />
          <p className="text-xs text-gray-500">{respuesta?.length ?? 0} caracteres</p>
        </div>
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
