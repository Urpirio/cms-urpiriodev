"use client"

import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { motion } from "motion/react"
import { removeToken, removeUser, getUser } from "@/lib/auth"
import { LogoutConfirmDialog } from "@/components/components - globales/lib - UI personalizada/LogoutConfirmDialog"
import type { AuthUser } from "@/types"
import {
  HiOutlineHome,
  HiOutlineGlobeAlt,
  HiOutlineDevicePhoneMobile,
  HiOutlineBriefcase,
  HiOutlineNewspaper,
  HiOutlineCpuChip,
  HiOutlineUser,
  HiOutlineQuestionMarkCircle,
  HiOutlineUsers,
  HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2"

const sectionConfig: Record<string, { label: string; icon: React.ReactNode }> = {
  "/admin": { label: "Dashboard", icon: <HiOutlineHome className="w-4 h-4" /> },
  "/admin/proyectos-web": { label: "Proyectos Web", icon: <HiOutlineGlobeAlt className="w-4 h-4" /> },
  "/admin/proyectos-mobiles": { label: "Proyectos Móviles", icon: <HiOutlineDevicePhoneMobile className="w-4 h-4" /> },
  "/admin/servicios": { label: "Servicios", icon: <HiOutlineBriefcase className="w-4 h-4" /> },
  "/admin/blog": { label: "Blog", icon: <HiOutlineNewspaper className="w-4 h-4" /> },
  "/admin/tecnologias": { label: "Tecnologías", icon: <HiOutlineCpuChip className="w-4 h-4" /> },
  "/admin/sobre-mi": { label: "Sobre Mí", icon: <HiOutlineUser className="w-4 h-4" /> },
  "/admin/faq": { label: "FAQ", icon: <HiOutlineQuestionMarkCircle className="w-4 h-4" /> },
  "/admin/clientes": { label: "Clientes", icon: <HiOutlineUsers className="w-4 h-4" /> },
  "/admin/perfil": { label: "Mi Perfil", icon: <HiOutlineUser className="w-4 h-4" /> },
}

function getBreadcrumb(pathname: string): { label: string; icon: React.ReactNode } {
  if (sectionConfig[pathname]) return sectionConfig[pathname]
  const match = Object.keys(sectionConfig)
    .filter((k) => k !== "/admin" && pathname.startsWith(k))
    .sort((a, b) => b.length - a.length)[0]
  return match ? sectionConfig[match] : { label: "Admin", icon: <HiOutlineHome className="w-4 h-4" /> }
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export default function AdminHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const breadcrumb = getBreadcrumb(pathname)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [user, setUserState] = useState<AuthUser | null>(null)

  useEffect(() => {
    setUserState(getUser())
  }, [])

  const handleLogoutConfirm = async () => {
    setLoading(true)
    removeToken()
    removeUser()
    await new Promise((r) => setTimeout(r, 300))
    router.push("/")
  }

  const userName = user?.name || "Admin"
  const initials = getInitials(userName)

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative h-16 flex items-center justify-between px-6 bg-gradient-to-r from-[#080808] via-[#0a0a0a] to-[#080808] shrink-0 overflow-hidden"
      >
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400/20 to-transparent" />

        <div className="flex items-center gap-4">
          {/* Avatar → navega a /admin/perfil */}
          <button
            onClick={() => router.push("/admin/perfil")}
            className="flex items-center gap-2.5 rounded-xl hover:bg-white/5 transition-all duration-200 pr-3 py-1"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-400/10 border border-green-400/30 text-green-400 text-xs font-semibold">
              {initials}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">Usuario</span>
              <span className="text-sm font-semibold text-white">{userName}</span>
            </div>
          </button>

          <div className="hidden sm:block w-px h-6 bg-white/10" />

       
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setDialogOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-red-400 hover:bg-red-500/10 hover:border-red-400/30 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-200 text-xs font-medium"
        >
          <HiOutlineArrowRightOnRectangle className="w-4 h-4" />
          <span className="hidden sm:inline">Cerrar sesión</span>
        </motion.button>
      </motion.header>

      <LogoutConfirmDialog
        open={dialogOpen}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setDialogOpen(false)}
        loading={loading}
      />
    </>
  )
}
