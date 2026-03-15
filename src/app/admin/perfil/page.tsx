'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'motion/react'
import toast from 'react-hot-toast'
import { getUser, setUser } from '@/lib/auth'
import { MOCK_USER } from '@/lib/mock-data'
import { FormField } from '@/components/components - globales/lib - UI personalizada/FormField'
import type { AuthUser } from '@/types'

// ─── Schemas ────────────────────────────────────────────────────────────────

const profileSchema = z.object({
    name: z.string().min(1, 'El nombre es obligatorio'),
    email: z.string().min(1, 'El email es requerido').email('Email inválido'),
})

const passwordSchema = z
    .object({
        password: z.string().min(6, 'Mínimo 6 caracteres'),
        confirmPassword: z.string().min(1, 'Confirma tu contraseña'),
    })
    .refine((d) => d.password === d.confirmPassword, {
        message: 'Las contraseñas no coinciden',
        path: ['confirmPassword'],
    })

type ProfileValues = z.infer<typeof profileSchema>
type PasswordValues = z.infer<typeof passwordSchema>

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getInitials(name: string): string {
    return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
}

function getPasswordStrength(password: string): { label: string; color: string; width: string } {
    if (password.length === 0) return { label: '', color: '', width: '0%' }
    if (password.length < 6) return { label: 'Débil', color: 'bg-red-400', width: '25%' }
    if (password.length < 10) return { label: 'Regular', color: 'bg-yellow-400', width: '50%' }
    if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[^a-zA-Z0-9]/.test(password))
        return { label: 'Fuerte', color: 'bg-green-400', width: '100%' }
    return { label: 'Buena', color: 'bg-green-400/70', width: '75%' }
}

const inputClass = 'w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200'

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PerfilPage() {
    const [user, setUserState] = useState<AuthUser | null>(null)
    const [loadingProfile, setLoadingProfile] = useState(false)
    const [loadingPassword, setLoadingPassword] = useState(false)
    const [password, setPassword] = useState('')

    useEffect(() => {
        let user = getUser()
        if (!user && process.env.NODE_ENV === 'development') {
            setUser(MOCK_USER)
            user = MOCK_USER
        }
        setUserState(user)
    }, [])

    const {
        register: registerProfile,
        handleSubmit: handleProfile,
        formState: { errors: profileErrors },
        watch: watchProfile,
    } = useForm<ProfileValues>({
        resolver: zodResolver(profileSchema),
        values: { name: user?.name ?? '', email: user?.email ?? '' },
        mode: 'onChange',
    })

    const {
        register: registerPassword,
        handleSubmit: handlePassword,
        formState: { errors: passwordErrors },
        reset: resetPassword,
    } = useForm<PasswordValues>({
        resolver: zodResolver(passwordSchema),
        mode: 'onChange',
    })

    const name = watchProfile('name')
    const email = watchProfile('email')
    const strength = getPasswordStrength(password)

    const onSaveProfile = async (data: ProfileValues) => {
        setLoadingProfile(true)
        try {
            // TODO: PUT /api/admin/auth/profile
            await new Promise((r) => setTimeout(r, 800))
            const updated: AuthUser = { ...user!, name: data.name, email: data.email }
            setUser(updated)
            setUserState(updated)
            toast.success('Perfil actualizado')
        } catch {
            toast.error('Error al actualizar el perfil')
        } finally {
            setLoadingProfile(false)
        }
    }

    const onSavePassword = async (_data: PasswordValues) => {
        setLoadingPassword(true)
        try {
            // TODO: PUT /api/admin/auth/password
            await new Promise((r) => setTimeout(r, 800))
            toast.success('Contraseña actualizada')
            resetPassword()
            setPassword('')
        } catch {
            toast.error('Error al actualizar la contraseña')
        } finally {
            setLoadingPassword(false)
        }
    }

    if (!user) return null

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
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">Cuenta</p>
                    <h1 className="text-3xl md:text-4xl font-bold text-white">Mi perfil</h1>
                    <div className="h-px w-16 bg-gradient-to-r from-green-400 to-transparent mt-3" />
                </div>

                {/* Avatar card */}
                <div className="flex items-center gap-5 p-5 rounded-2xl border border-white/8 bg-[#0d0d0d]">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-400/10 border-2 border-green-400/30 text-green-400 text-xl font-bold shrink-0">
                        {getInitials(user.name)}
                    </div>
                    <div>
                        <p className="text-lg font-bold text-white">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                        <p className="text-xs text-gray-600 mt-1 uppercase tracking-widest">Administrador</p>
                    </div>
                </div>

                <div className='flex gap-5 w-full'>
                    {/* Info personal */}
                    <section className="p-6 rounded-2xl border border-white/8 bg-[#0d0d0d] space-y-5 grow">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-1">Información personal</p>
                            <div className="h-px w-8 bg-gradient-to-r from-green-400 to-transparent mt-2" />
                        </div>

                        <form onSubmit={handleProfile(onSaveProfile)} className="space-y-4">
                            <FormField label="Nombre" error={profileErrors.name?.message} isValid={!!name && !profileErrors.name} required>
                                <input {...registerProfile('name')} placeholder="Tu nombre completo" className={inputClass} />
                            </FormField>

                            <FormField label="Email" error={profileErrors.email?.message} isValid={!!email && !profileErrors.email} required>
                                <input {...registerProfile('email')} type="email" placeholder="tu@email.com" className={inputClass} />
                            </FormField>

                            <div className="flex justify-end pt-1">
                                <button
                                    type="submit"
                                    disabled={loadingProfile}
                                    className="px-6 py-2.5 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
                                >
                                    {loadingProfile ? 'Guardando...' : 'Guardar cambios'}
                                </button>
                            </div>
                        </form>
                    </section>

                    {/* Cambiar contraseña */}
                    <section className="p-6 rounded-2xl border border-white/8 bg-[#0d0d0d] space-y-5 grow">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-1">Seguridad</p>
                            <div className="h-px w-8 bg-gradient-to-r from-green-400 to-transparent mt-2" />
                        </div>

                        <form onSubmit={handlePassword(onSavePassword)} className="space-y-4">
                            <FormField label="Nueva contraseña" error={passwordErrors.password?.message}>
                                <input
                                    {...registerPassword('password', { onChange: (e) => setPassword(e.target.value) })}
                                    type="password"
                                    placeholder="••••••••"
                                    className={inputClass}
                                />
                                {password.length > 0 && (
                                    <div className="flex flex-col gap-1 mt-2">
                                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                            <div className={`h-full rounded-full transition-all duration-300 ${strength.color}`} style={{ width: strength.width }} />
                                        </div>
                                        <span className="text-xs text-gray-500">{strength.label}</span>
                                    </div>
                                )}
                            </FormField>

                            <FormField label="Confirmar contraseña" error={passwordErrors.confirmPassword?.message}>
                                <input {...registerPassword('confirmPassword')} type="password" placeholder="••••••••" className={inputClass} />
                            </FormField>

                            <div className="flex justify-end pt-1">
                                <button
                                    type="submit"
                                    disabled={loadingPassword}
                                    className="px-6 py-2.5 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
                                >
                                    {loadingPassword ? 'Actualizando...' : 'Actualizar contraseña'}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </motion.div>
        </div>
    )
}
