'use client'

import { motion, AnimatePresence } from 'motion/react'
import { HiOutlineExclamationTriangle, HiOutlineArrowRightOnRectangle } from 'react-icons/hi2'

interface LogoutConfirmDialogProps {
  open: boolean
  onConfirm: () => void
  onCancel: () => void
  loading?: boolean
}

export function LogoutConfirmDialog({ open, onConfirm, onCancel, loading = false }: LogoutConfirmDialogProps) {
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
            onClick={onCancel}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm p-6 rounded-2xl bg-[#0d0d0d] border border-white/8"
          >
            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-500/10">
                <HiOutlineExclamationTriangle className="w-6 h-6 text-red-400" />
              </div>
            </div>

            {/* Content */}
            <h2 className="text-center text-lg font-semibold text-white mb-2">
              ¿Cerrar sesión?
            </h2>
            <p className="text-center text-sm text-gray-400 mb-6">
              Serás desconectado de tu cuenta. Necesitarás iniciar sesión nuevamente para acceder al panel.
            </p>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={onCancel}
                disabled={loading}
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancelar
              </button>
              <button
                onClick={onConfirm}
                disabled={loading}
                className="flex-1 px-4 py-2.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 text-sm font-medium hover:bg-red-500/30 hover:border-red-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <HiOutlineArrowRightOnRectangle className="w-4 h-4" />
                {loading ? 'Cerrando...' : 'Cerrar sesión'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
