'use client'

import { useState, useEffect, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'motion/react'
import { useAdminAuth } from '@/components/components - globales/hooks/useAdminAuth'

// ─── Schemas ────────────────────────────────────────────────────────────────

const loginSchema = z.object({
  email: z.string().min(1, 'El email es requerido').email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

const emailSchema = z.object({
  email: z.string().min(1, 'El email es requerido').email('Email inválido'),
})

const codeSchema = z.object({
  code: z.string().length(6, 'El código debe tener 6 dígitos'),
})

const resetSchema = z
  .object({
    password: z.string().min(6, 'Mínimo 6 caracteres'),
    confirm: z.string().min(1, 'Confirma tu contraseña'),
  })
  .refine((data) => data.password === data.confirm, {
  message: 'Las contraseñas no coinciden',
  path: ['confirm'],
})

type LoginData = z.infer<typeof loginSchema>
type EmailData = z.infer<typeof emailSchema>
type CodeData = z.infer<typeof codeSchema>
type ResetData = z.infer<typeof resetSchema>

// ─── Types ───────────────────────────────────────────────────────────────────

type Tab = 'login' | 'forgot' | 'verify' | 'reset'

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getPasswordStrength(password: string): { label: string; color: string; width: string } {
  if (password.length === 0) return { label: '', color: '', width: '0%' }
  if (password.length < 6) return { label: 'Débil', color: 'bg-red-400', width: '25%' }
  if (password.length < 10) return { label: 'Regular', color: 'bg-yellow-400', width: '50%' }
  if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[^a-zA-Z0-9]/.test(password))
    return { label: 'Fuerte', color: 'bg-green-400', width: '100%' }
  return { label: 'Buena', color: 'bg-green-400/70', width: '75%' }
}

// ─── Shared UI ───────────────────────────────────────────────────────────────

const inputClass =
  'w-full px-4 py-2.5 rounded-xl bg-[#1a1a1a] border border-white/10 text-white placeholder:text-gray-600 text-sm outline-none focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 transition-all duration-200'

const labelClass = 'text-xs font-medium text-gray-400 uppercase tracking-wide'

const primaryBtn =
  'w-full py-3 rounded-xl bg-green-400 text-black font-semibold text-sm hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100'

const ghostLink =
  'text-xs text-gray-500 hover:text-green-400 transition-colors duration-200 cursor-pointer'

const slideVariants = {
  enter: { opacity: 0, x: 20 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
}

// ─── Tab: Login ──────────────────────────────────────────────────────────────

function LoginTab({ onForgot }: { onForgot: () => void }) {
  const { login, loading } = useAdminAuth()
  const [serverError, setServerError] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginData) => {
    setServerError(null)
    try {
      await login(data.email, data.password)
    } catch {
      setServerError('Credenciales inválidas')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="login-email" className={labelClass}>Email</label>
        <input id="login-email" type="email" autoComplete="email"
          placeholder="admin@ejemplo.com" className={inputClass} {...register('email')} />
        {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="login-password" className={labelClass}>Contraseña</label>
        <input id="login-password" type="password" autoComplete="current-password"
          placeholder="••••••••" className={inputClass} {...register('password')} />
        {errors.password && <p className="text-xs text-red-400">{errors.password.message}</p>}
      </div>

      {serverError && <p className="text-xs text-red-400 text-center">{serverError}</p>}

      <button type="submit" disabled={loading} className={primaryBtn}>
        {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
      </button>

      <p className="text-center">
        <span className={ghostLink} onClick={onForgot}>
          ¿Olvidaste tu contraseña?
        </span>
      </p>
    </form>
  )
}

// ─── Tab: Forgot ─────────────────────────────────────────────────────────────

function ForgotTab({ onSent, onBack }: { onSent: (email: string) => void; onBack: () => void }) {
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<EmailData>({
    resolver: zodResolver(emailSchema),
  })

  const onSubmit = async (data: EmailData) => {
    setLoading(true)
    // TODO: connect to POST /api/admin/auth/forgot-password
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    onSent(data.email)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <p className="text-xs text-gray-500 leading-relaxed">
        Ingresa tu email y te enviaremos un código de 6 dígitos para recuperar tu cuenta.
      </p>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="forgot-email" className={labelClass}>Email</label>
        <input id="forgot-email" type="email" autoComplete="email"
          placeholder="admin@ejemplo.com" className={inputClass} {...register('email')} />
        {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
      </div>

      <button type="submit" disabled={loading} className={primaryBtn}>
        {loading ? 'Enviando código...' : 'Enviar código'}
      </button>

      <p className="text-center">
        <span className={ghostLink} onClick={onBack}>← Volver al login</span>
      </p>
    </form>
  )
}

// ─── Tab: Verify ─────────────────────────────────────────────────────────────

function VerifyTab({
  email,
  onVerified,
  onBack,
}: {
  email: string
  onVerified: () => void
  onBack: () => void
}) {
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [cooldown, setCooldown] = useState(60)

  const { register, handleSubmit, formState: { errors } } = useForm<CodeData>({
    resolver: zodResolver(codeSchema),
  })

  useEffect(() => {
    if (cooldown <= 0) return
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [cooldown])

  const onSubmit = async (data: CodeData) => {
    setServerError(null)
    setLoading(true)
    // TODO: connect to POST /api/admin/auth/verify-code
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    // Simulate wrong code for demo
    if (data.code !== '000000') {
      onVerified()
    } else {
      setServerError('Código inválido o expirado')
    }
  }

  const handleResend = async () => {
    if (cooldown > 0) return
    setCooldown(60)
    // TODO: connect to POST /api/admin/auth/forgot-password
    await new Promise((r) => setTimeout(r, 500))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <p className="text-xs text-gray-500 leading-relaxed">
        Hemos enviado un código de 6 dígitos a{' '}
        <span className="text-gray-300 font-medium">{email}</span>
      </p>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="verify-code" className={labelClass}>Código de verificación</label>
        <input
          id="verify-code"
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="000000"
          className={`${inputClass} text-center tracking-[0.5em] font-mono text-lg`}
          {...register('code')}
        />
        {errors.code && <p className="text-xs text-red-400">{errors.code.message}</p>}
      </div>

      {serverError && <p className="text-xs text-red-400 text-center">{serverError}</p>}

      <button type="submit" disabled={loading} className={primaryBtn}>
        {loading ? 'Verificando...' : 'Verificar código'}
      </button>

      <div className="flex items-center justify-between">
        <span className={ghostLink} onClick={onBack}>← Volver</span>
        <span
          className={`text-xs transition-colors duration-200 ${
            cooldown > 0 ? 'text-gray-600 cursor-default' : 'text-gray-500 hover:text-green-400 cursor-pointer'
          }`}
          onClick={handleResend}
        >
          {cooldown > 0 ? `Reenviar en ${cooldown}s` : 'Reenviar código'}
        </span>
      </div>
    </form>
  )
}

// ─── Tab: Reset ───────────────────────────────────────────────────────────────

function ResetTab({ onDone }: { onDone: () => void }) {
  const [loading, setLoading] = useState(false)
  const [password, setPassword] = useState('')
  const strength = getPasswordStrength(password)

  const { register, handleSubmit, formState: { errors } } = useForm<ResetData>({
    resolver: zodResolver(resetSchema),
  })

  const onSubmit = async (_data: ResetData) => {
    setLoading(true)
    // TODO: connect to POST /api/admin/auth/reset-password
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    onDone()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <p className="text-xs text-gray-500 leading-relaxed">
        Elige una contraseña segura para tu cuenta.
      </p>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="reset-password" className={labelClass}>Nueva contraseña</label>
        <input
          id="reset-password"
          type="password"
          placeholder="••••••••"
          className={inputClass}
          {...register('password', {
            onChange: (e) => setPassword(e.target.value),
          })}
        />
        {password.length > 0 && (
          <div className="flex flex-col gap-1 mt-1">
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${strength.color}`}
                style={{ width: strength.width }}
              />
            </div>
            <span className="text-xs text-gray-500">{strength.label}</span>
          </div>
        )}
        {errors.password && <p className="text-xs text-red-400">{errors.password.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="reset-confirm" className={labelClass}>Confirmar contraseña</label>
        <input id="reset-confirm" type="password" placeholder="••••••••"
          className={inputClass} {...register('confirm')} />
        {errors.confirm && <p className="text-xs text-red-400">{errors.confirm.message}</p>}
      </div>

      <button type="submit" disabled={loading} className={primaryBtn}>
        {loading ? 'Restableciendo...' : 'Restablecer contraseña'}
      </button>
    </form>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const tabTitles: Record<Tab, string> = {
  login: 'Panel de administración',
  forgot: 'Recuperar contraseña',
  verify: 'Verifica tu identidad',
  reset: 'Restablecer contraseña',
}

export default function LoginPage() {
  const [tab, setTab] = useState<Tab>('login')
  const [recoveryEmail, setRecoveryEmail] = useState('')

  const handleSent = useCallback((email: string) => {
    setRecoveryEmail(email)
    setTab('verify')
  }, [])

  const handleVerified = useCallback(() => setTab('reset'), [])
  const handleDone = useCallback(() => setTab('login'), [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#080808] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-sm p-10 rounded-2xl bg-[#0d0d0d] border border-white/8 hover:border-green-400/20 transition-all duration-300"
      >
        {/* Branding */}
        <div className="mb-8">
          <h1 className="text-xl font-bold text-white">
            Urpirio<span className="text-green-400">Dev</span>
          </h1>
          <div className="h-px w-12 bg-gradient-to-r from-green-400 to-transparent mt-2 mb-3" />
          <p className="text-xs font-medium text-gray-500 uppercase tracking-widest">
            {tabTitles[tab]}
          </p>
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            {tab === 'login' && (
              <LoginTab onForgot={() => setTab('forgot')} />
            )}
            {tab === 'forgot' && (
              <ForgotTab onSent={handleSent} onBack={() => setTab('login')} />
            )}
            {tab === 'verify' && (
              <VerifyTab email={recoveryEmail} onVerified={handleVerified} onBack={() => setTab('forgot')} />
            )}
            {tab === 'reset' && (
              <ResetTab onDone={handleDone} />
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
