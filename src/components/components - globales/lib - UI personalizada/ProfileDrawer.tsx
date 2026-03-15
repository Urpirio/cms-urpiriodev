'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'motion/react'
import { HiOutlineXMark, HiOutlineUser } from 'react-icons/hi2'
import toast from 'react-hot-toast'
import { setUser } from '@/lib/auth'
import { FormField } from '@/components/components - globales/lib - UI personalizada/FormField'
import type { AuthUser } from '@/types'

const profileSchema = z.object({
  name: z.string().min(1, 'El nombre es obligatorio'),
  email: z.string().min(1, 'El email es requerido').email('Email inválido'),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
}).refine((data) => {
  if (data.password && data.password.length > 0) {
    return data.password === data.confirmPassword
  }
  return true
}, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
})

type ProfileFormValues = z.infer<typeof profileSchema>

interface ProfileDrawerProps {
  open: boolean
  onClose: () => void
  user: AuthUser
  onUpdate: (user: AuthUser) => void
}

function getPasswordStrength(password: string): { label: string; color: string; width: string } {
  if (password.length === 0) return { label: '', color: '', width: '0%' }
  if (password.length < 6) return { label: 'Débil', color: 'bg-red-400', width: '25%' }
  if (password.length < 10) return { label: 'Regular', color: 'bg-yellow-400', width: '50%' }
  if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[^a-zA-Z0-9]/.test(password))
    return { label: 'Fuerte', color: 'bg-green-400', width: '100%' }
  return { label: 'Buena', color: 'bg-green-400/70', width: '75%' }
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

const inputClass = 'w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200'

export function ProfileDrawer({ open, onClose, user, onUpdate }: ProfileDrawerProps) {
  const [loading, setLoading] = useState(false)
  const [password, setPassword] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      password: '',
      confirmPassword: '',
    },
    mode: 'onChange',
  })

  const name = watch('name')
  const email = watch('email')
  const strength = getPasswordStrength(password)

  const onSubmit = async (data: ProfileFormValues) => {
    setLoading(true)
    try {
      // TODO: connect to PUT /api/admin/auth/profile
      await new Promise((r) => setTimeout(r, 1000))
      
      const updatedUser: AuthUser = {
        ...user,
        name: data.name,
        email: data.email,
      }
      
      setUser(updatedUser)
      onUpdate(updatedUser)
      toast.success('Perfil actualizado correctamente')
      reset({ name: data.name, email: data.email, password: '', confirmPassword: '' })
      setPassword('')
      onClose()
    } catch {
      toast.error('Error al actualizar el perfil')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-[#0d0d0d] border-l border-white/8 overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0d0d0d] border-b border-white/8">
              <h2 className="text-lg font-bold text-white">Mi perfil</h2>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200"
                aria-label="Cerrar"
              >
                <HiOutlineXMark className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Avatar section */}
              <div className="flex flex-col items-center gap-3 pb-6 border-b border-white/5">
                <div className="flex items-center justify-center w-20 h-20 rounded-full bg-green-400/10 border-2 border-green-400/30 text-green-400 text-2xl font-bold">
                  {getInitials(user.name)}
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-white">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">
                    Información personal
                  </p>
                  
                  <div className="space-y-4">
                    <FormField label="Nombre" error={errors.name?.message} isValid={!!name && !errors.name} required>
                      <input {...register('name')} placeholder="Tu nombre completo" className={inputClass} />
                    </FormField>

                    <FormField label="Email" error={errors.email?.message} isValid={!!email && !errors.email} required>
                      <input {...register('email')} type="email" placeholder="tu@email.com" className={inputClass} />
                    </FormField>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">
                    Cambiar contraseña
                  </p>
                  <p className="text-xs text-gray-600 mb-4">
                    Deja estos campos vacíos si no deseas cambiar tu contraseña
                  </p>

                  <div className="space-y-4">
                    <FormField label="Nueva contraseña" error={errors.password?.message}>
                      <input
                        {...register('password', {
                          onChange: (e) => setPassword(e.target.value),
                        })}
                        type="password"
                        placeholder="••••••••"
                        className={inputClass}
                      />
                      {password.length > 0 && (
                        <div className="flex flex-col gap-1 mt-2">
                          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${strength.color}`}
                              style={{ width: strength.width }}
                            />
                          </div>
                          <span className="text-xs text-gray-500">{strength.label}</span>
                        </div>
                      )}
                    </FormField>

                    <FormField label="Confirmar contraseña" error={errors.confirmPassword?.message}>
                      <input
                        {...register('confirmPassword')}
                        type="password"
                        placeholder="••••••••"
                        className={inputClass}
                      />
                    </FormField>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
                >
                  {loading ? 'Guardando...' : 'Guardar cambios'}
                </button>
              </form>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
