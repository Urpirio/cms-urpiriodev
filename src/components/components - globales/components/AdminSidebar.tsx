"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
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
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlineIdentification,
} from "react-icons/hi2"

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
}

const mainNavItems: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: <HiOutlineHome className="w-5 h-5" /> },
  { label: "Proyectos Web", href: "/admin/proyectos-web", icon: <HiOutlineGlobeAlt className="w-5 h-5" /> },
  { label: "Proyectos Móviles", href: "/admin/proyectos-mobiles", icon: <HiOutlineDevicePhoneMobile className="w-5 h-5" /> },
  { label: "Servicios", href: "/admin/servicios", icon: <HiOutlineBriefcase className="w-5 h-5" /> },
  { label: "Blog", href: "/admin/blog", icon: <HiOutlineNewspaper className="w-5 h-5" /> },
  { label: "Tecnologías", href: "/admin/tecnologias", icon: <HiOutlineCpuChip className="w-5 h-5" /> },
  { label: "Sobre Mí", href: "/admin/sobre-mi", icon: <HiOutlineUser className="w-5 h-5" /> },
]

const secondaryNavItems: NavItem[] = [
  { label: "FAQ", href: "/admin/faq", icon: <HiOutlineQuestionMarkCircle className="w-5 h-5" /> },
  { label: "Clientes", href: "/admin/clientes", icon: <HiOutlineUsers className="w-5 h-5" /> },
]

const accountNavItems: NavItem[] = [
  { label: "Mi Perfil", href: "/admin/perfil", icon: <HiOutlineIdentification className="w-5 h-5" /> },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin"
    return pathname.startsWith(href)
  }

  const navLinkClass = (href: string) =>
    `relative flex items-center gap-3 px-4 py-2.5 text-sm rounded-xl transition-all duration-200 ${
      isActive(href)
        ? "bg-green-400/10 text-green-400"
        : "text-gray-400 hover:bg-white/5 hover:text-white"
    }`

  const NavGroup = ({ items }: { items: NavItem[] }) => (
    <>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={() => setOpen(false)}
          className={navLinkClass(item.href)}
        >
          {item.icon}
          <span className="flex-1">{item.label}</span>
          {isActive(item.href) && (
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
          )}
        </Link>
      ))}
    </>
  )

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Branding */}
      <div className="px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-white tracking-tight">
            U<span className="text-green-400">Dev</span>
          </span>
        </div>
        <p className="text-xs text-gray-600 mt-0.5 uppercase tracking-widest">Panel Administrativo</p>
      </div>

      <div className="border-t border-white/5" />

      {/* Nav */}
      <nav className="flex flex-col gap-1 p-4 flex-1">
        <NavGroup items={mainNavItems} />

        <div className="border-t border-white/5 my-2" />

        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600 px-4 mb-1">
          Gestión
        </p>
        <NavGroup items={secondaryNavItems} />

        <div className="border-t border-white/5 my-2" />

        <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600 px-4 mb-1">
          Cuenta
        </p>
        <NavGroup items={accountNavItems} />
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-white/5">
        <p className="text-xs text-gray-700">© UrpirioDev</p>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-[260px] min-h-screen bg-[#0d0d0d] border-r border-white/5 shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile hamburger */}
      <button
        className="lg:hidden fixed top-3 left-4 z-50 p-2 rounded-xl bg-[#0d0d0d] border border-white/10 text-white/70 hover:text-white hover:border-white/20 transition-all duration-200"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle sidebar"
      >
        {open ? <HiOutlineXMark className="w-5 h-5" /> : <HiOutlineBars3 className="w-5 h-5" />}
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile sidebar panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="lg:hidden fixed top-0 left-0 z-50 h-full w-[260px] bg-[#0d0d0d] border-r border-white/5"
          >
            <div className="flex items-center justify-between px-4 py-4 border-b border-white/5">
              <span className="text-sm font-semibold text-white/80">Menú</span>
              <button
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200"
                aria-label="Cerrar menú"
              >
                <HiOutlineXMark className="w-5 h-5" />
              </button>
            </div>
            {sidebarContent}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
