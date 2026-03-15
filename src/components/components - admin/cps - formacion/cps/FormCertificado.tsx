'use client'

import { useForm, useController } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { RefObject } from 'react'
import { FormField } from '@/components/components - globales/lib - UI personalizada/FormField'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// ─── Schema ────────────────────────────────────────────────────────────────

const formSchema = z.object({
  nombre: z.string().min(1, 'El nombre es obligatorio'),
  entidad: z.string().min(1, 'La entidad es obligatoria'),
  fecha: z.string().min(1, 'La fecha es obligatoria'),
  categoria: z.string().min(1, 'La categoría es obligatoria'),
  color: z.enum(['green', 'blue', 'red', 'purple', 'yellow'], {
    message: 'Selecciona un color válido',
  }),
  sort_order: z.number().int('Debe ser un entero'),
})

type FormValues = z.infer<typeof formSchema>

// ─── Props ─────────────────────────────────────────────────────────────────

interface FormCertificadoProps {
  defaultValues?: Partial<FormValues>
  onSubmit: (data: FormValues) => void | Promise<void>
  loading?: boolean
  submitRef?: RefObject<HTMLButtonElement | null>
}

// ─── Color options ──────────────────────────────────────────────────────────

const COLOR_OPTIONS: { value: FormValues['color']; label: string }[] = [
  { value: 'green', label: 'Verde' },
  { value: 'blue', label: 'Azul' },
  { value: 'red', label: 'Rojo' },
  { value: 'purple', label: 'Morado' },
  { value: 'yellow', label: 'Amarillo' },
]

// ─── Classes ───────────────────────────────────────────────────────────────

const inputClass = 'w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200'
const submitBtnClass = 'w-full px-6 py-3 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100'

// ─── Component ─────────────────────────────────────────────────────────────

export function FormCertificado({ defaultValues, onSubmit, loading = false, submitRef }: FormCertificadoProps) {
  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nombre: '',
      entidad: '',
      fecha: '',
      categoria: '',
      color: 'green',
      sort_order: 0,
      ...defaultValues,
    },
    mode: 'onChange',
  })

  const nombre = watch('nombre')
  const entidad = watch('entidad')
  const fecha = watch('fecha')
  const categoria = watch('categoria')
  const sort_order = watch('sort_order')

  const { field: colorField } = useController({ name: 'color', control })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField label="Nombre" error={errors.nombre?.message} isValid={!!nombre && !errors.nombre} required>
        <input {...register('nombre')} placeholder="Nombre del certificado" className={inputClass} />
      </FormField>

      <FormField label="Entidad" error={errors.entidad?.message} isValid={!!entidad && !errors.entidad} required>
        <input {...register('entidad')} placeholder="Ej: Udemy, Coursera, Google" className={inputClass} />
      </FormField>

      <FormField label="Fecha" error={errors.fecha?.message} isValid={!!fecha && !errors.fecha} required>
        <input {...register('fecha')} placeholder="Ej: Marzo 2024" className={inputClass} />
      </FormField>

      <FormField label="Categoría" error={errors.categoria?.message} isValid={!!categoria && !errors.categoria} required>
        <input {...register('categoria')} placeholder="Ej: Frontend, Backend, Cloud" className={inputClass} />
      </FormField>

      <FormField label="Color" error={errors.color?.message} isValid={!!colorField.value && !errors.color} required>
        <Select value={colorField.value} onValueChange={colorField.onChange}>
          <SelectTrigger className="w-full h-auto">
            <SelectValue placeholder="Selecciona un color" />
          </SelectTrigger>
          <SelectContent>
            {COLOR_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
