'use client'

import { useForm, useController } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { RefObject, useState } from 'react'
import { TagInput } from '@/components/components - globales/lib - UI personalizada/TagInput'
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
  empresa: z.string().min(1, 'La empresa es obligatoria'),
  rol: z.string().min(1, 'El rol es obligatorio'),
  periodo: z.string().min(1, 'El período es obligatorio'),
  ubicacion: z.string().min(1, 'La ubicación es obligatoria'),
  tipo: z.enum(['Tiempo completo', 'Freelance', 'Pasantía'], {
    message: 'Selecciona un tipo válido',
  }),
  highlight: z.boolean(),
  sort_order: z.number().int('Debe ser un entero'),
})

type FormValues = z.infer<typeof formSchema>

// ─── Props ─────────────────────────────────────────────────────────────────

interface FormExperienciaProps {
  defaultValues?: Partial<FormValues & { logros: string[] }>
  onSubmit: (data: FormValues & { logros: string[] }) => void | Promise<void>
  loading?: boolean
  submitRef?: RefObject<HTMLButtonElement | null>
}

// ─── Classes ───────────────────────────────────────────────────────────────

const inputClass = 'w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200'
const submitBtnClass = 'w-full px-6 py-3 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100'

// ─── Component ─────────────────────────────────────────────────────────────

export function FormExperiencia({ defaultValues, onSubmit, loading = false, submitRef }: FormExperienciaProps) {
  const [logros, setLogros] = useState<string[]>(defaultValues?.logros ?? [])

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      empresa: '',
      rol: '',
      periodo: '',
      ubicacion: '',
      tipo: 'Tiempo completo',
      highlight: false,
      sort_order: 0,
      ...defaultValues,
    },
    mode: 'onChange',
  })

  const empresa = watch('empresa')
  const rol = watch('rol')
  const periodo = watch('periodo')
  const ubicacion = watch('ubicacion')
  const sort_order = watch('sort_order')

  const { field: tipoField } = useController({ name: 'tipo', control })

  const handleFormSubmit = (data: FormValues) => {
    onSubmit({ ...data, logros })
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
      <FormField label="Empresa" error={errors.empresa?.message} isValid={!!empresa && !errors.empresa} required>
        <input {...register('empresa')} placeholder="Nombre de la empresa" className={inputClass} />
      </FormField>

      <FormField label="Rol" error={errors.rol?.message} isValid={!!rol && !errors.rol} required>
        <input {...register('rol')} placeholder="Ej: Desarrollador Frontend" className={inputClass} />
      </FormField>

      <FormField label="Período" error={errors.periodo?.message} isValid={!!periodo && !errors.periodo} required>
        <input {...register('periodo')} placeholder="Ej: Ene 2022 – Dic 2023" className={inputClass} />
      </FormField>

      <FormField label="Ubicación" error={errors.ubicacion?.message} isValid={!!ubicacion && !errors.ubicacion} required>
        <input {...register('ubicacion')} placeholder="Ej: Remoto, Lima, Perú" className={inputClass} />
      </FormField>

      <FormField label="Tipo" error={errors.tipo?.message} isValid={!!tipoField.value && !errors.tipo} required>
        <Select value={tipoField.value} onValueChange={tipoField.onChange}>
          <SelectTrigger className="w-full h-auto">
            <SelectValue placeholder="Selecciona un tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Tiempo completo">Tiempo completo</SelectItem>
            <SelectItem value="Freelance">Freelance</SelectItem>
            <SelectItem value="Pasantía">Pasantía</SelectItem>
          </SelectContent>
        </Select>
      </FormField>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">Logros</label>
        <TagInput
          tags={logros}
          onAdd={(tag) => setLogros((prev) => [...prev, tag])}
          onRemove={(i) => setLogros((prev) => prev.filter((_, idx) => idx !== i))}
          placeholder="Añadir logro y presionar Enter"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          {...register('highlight')}
          type="checkbox"
          id="highlight"
          className="size-4 rounded border-white/10 bg-[#0d0d0d] accent-green-400"
        />
        <label htmlFor="highlight" className="text-sm text-gray-400">
          Destacar experiencia
        </label>
      </div>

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
