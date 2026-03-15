"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { apiGet } from "@/lib/api-client";
import { StatCard } from "@/components/components - globales/lib - UI personalizada/StatCard";
import type { DashboardData } from "@/types";
import {
  HiOutlineGlobeAlt,
  HiOutlineDevicePhoneMobile,
  HiOutlineBriefcase,
  HiOutlineNewspaper,
  HiOutlineCpuChip,
  HiOutlineAcademicCap,
  HiOutlineQuestionMarkCircle,
  HiOutlineUsers,
  HiOutlineExclamationTriangle,
} from "react-icons/hi2";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DataTableShacn } from "@/components/components - globales/lib - UI personalizada/DataTableShacn";

const STAT_LABELS: {
  key: keyof DashboardData["counts"];
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    key: "proyectos_web",
    label: "Proyectos Web",
    icon: <HiOutlineGlobeAlt className="w-5 h-5" />,
  },
  {
    key: "proyectos_mobiles",
    label: "Proyectos Móviles",
    icon: <HiOutlineDevicePhoneMobile className="w-5 h-5" />,
  },
  {
    key: "servicios",
    label: "Servicios",
    icon: <HiOutlineBriefcase className="w-5 h-5" />,
  },
  {
    key: "blog",
    label: "Blog",
    icon: <HiOutlineNewspaper className="w-5 h-5" />,
  },
  {
    key: "tecnologias",
    label: "Tecnologías",
    icon: <HiOutlineCpuChip className="w-5 h-5" />,
  },
  {
    key: "certificados",
    label: "Certificados",
    icon: <HiOutlineAcademicCap className="w-5 h-5" />,
  },
  {
    key: "faq",
    label: "FAQ",
    icon: <HiOutlineQuestionMarkCircle className="w-5 h-5" />,
  },
  {
    key: "clientes",
    label: "Clientes",
    icon: <HiOutlineUsers className="w-5 h-5" />,
  },
];

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiGet<DashboardData>("/api/admin/dashboard")
      .then((data) => {
        setData(data);
        console.log("Dashboard data:", data);
      })
      .catch((err: Error) =>
        setError(err.message ?? "Error al cargar el dashboard"),
      )
      .finally(() => setLoading(false));
  }, []);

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
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
            Bienvenido de vuelta
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Dashboard
          </h1>
          <div className="h-px w-16 bg-gradient-to-r from-green-400 to-transparent mt-3" />
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            <HiOutlineExclamationTriangle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        {/* Stats */}
        <section>
          <h2 className="mb-4 text-xs font-semibold text-gray-500 uppercase tracking-widest">
            Resumen de contenido
          </h2>
          {loading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-20 animate-pulse rounded-2xl bg-white/5"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {STAT_LABELS.map(({ key, label, icon }, index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                >
                  <StatCard
                    label={label}
                    value={data?.counts[key] ?? 0}
                    icon={icon}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Recent clients */}
        <section>
          <h2 className="mb-4 text-xs font-semibold text-gray-500 uppercase tracking-widest">
            Clientes recientes
          </h2>
          <DataTableShacn
            Header={["Cliente", "Email", "Categoría", "Proyecto", "Estado"]}
            loading={loading}
          >
            {data?.recentClients?.map((client) => (
              <TableRow
                key={client.clientId}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <TableCell className="text-gray-400 py-5">
                  {client.firstName + " " + client.lastName}
                </TableCell>
                <TableCell className="text-gray-400 py-5">{client.email}</TableCell>
                <TableCell className="text-gray-400 py-5">
                  {client.solicitud?.serviceCategory ?? "—"}
                </TableCell>
                <TableCell className="text-gray-400 py-5 max-w-xs truncate">
                  {client.solicitud?.titleProyect ?? "—"}
                </TableCell>
                <TableCell className="py-5">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      client.statusCliente
                        ? "bg-green-400/10 text-green-400"
                        : "bg-white/8 text-gray-400"
                    }`}
                  >
                    {client.statusCliente ? "Activo" : "Pendiente"}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </DataTableShacn>
        </section>
      </motion.div>
    </div>
  );
}
