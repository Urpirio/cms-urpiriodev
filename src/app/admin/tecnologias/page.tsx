"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import { useAdminCRUD } from "@/components/components - globales/hooks/useAdminCRUD";
import {
  DataTable,
  ColumnDef,
} from "@/components/components - globales/lib - UI personalizada/DataTable";
import { FormModal } from "@/components/components - globales/lib - UI personalizada/FormModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { FormTecnologia } from "@/components/components - admin/cps - tecnologias/cps/FormTecnologia";
import { Tecnologia } from "@/types";
import { HiOutlinePlus } from "react-icons/hi2";

type TecnologiaFormValues = {
  nameTechnology: string;
  descriptionTechnology: string;
  categoryService: string;
};

const primaryBtn =
  "flex items-center gap-2 px-5 py-2.5 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300";

function LoadingSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-12 animate-pulse rounded-2xl bg-white/5" />
      ))}
    </div>
  );
}

export default function TecnologiasPage() {
  const {
    data: tecnologias,
    loading,
    create,
    update,
    remove,
  } = useAdminCRUD<Tecnologia>("tecnologias");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Tecnologia | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Tecnologia | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const submitRef = useRef<HTMLButtonElement>(null);

  const columns: ColumnDef<Tecnologia & Record<string, unknown>>[] = [
    { key: "nameTechnology", header: "Nombre" },
    {
      key: "descriptionTechnology",
      header: "Descripción",
      render: (item) => (
        <span className="line-clamp-2 max-w-xs text-gray-400">
          {(item as Tecnologia).descriptionTechnology}
        </span>
      ),
    },
    { key: "categoryService", header: "Categoría de servicio" },
  ];

  const handleFormSubmit = async (formData: TecnologiaFormValues) => {
    setSubmitting(true);
    try {
      if (editing) {
        await update(editing.id, formData);
      } else {
        await create(formData);
      }
      setModalOpen(false);
      setEditing(null);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
              Gestión de portafolio
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Tecnologías
            </h1>
            <div className="h-px w-16 bg-gradient-to-r from-green-400 to-transparent mt-3" />
          </div>
          <button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            className={primaryBtn}
          >
            <HiOutlinePlus className="w-4 h-4" /> Nueva tecnología
          </button>
        </div>

        {loading ? (
          <LoadingSkeleton />
        ) : (
          <DataTable<Tecnologia & Record<string, unknown>>
            columns={columns}
            data={tecnologias as (Tecnologia & Record<string, unknown>)[]}
            searchKey="name_technology"
            onEdit={(item) => {
              setEditing(item as Tecnologia);
              setModalOpen(true);
            }}
            onDelete={(item) => setDeleteTarget(item as Tecnologia)}
          />
        )}

        <FormModal
          title={editing ? "Editar tecnología" : "Nueva tecnología"}
          open={modalOpen}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          onSubmit={() => submitRef.current?.click()}
          loading={submitting}
        >
          <FormTecnologia
            key={editing?.id ?? "new"}
            defaultValues={
              editing
                ? {
                    nameTechnology: editing.nameTechnology,
                    descriptionTechnology: editing.descriptionTechnology,
                    categoryService: editing.categoryService,
                  }
                : undefined
            }
            onSubmit={handleFormSubmit}
            loading={submitting}
            submitRef={submitRef}
          />
        </FormModal>

        <ConfirmDialog
          open={!!deleteTarget}
          title="¿Eliminar tecnología?"
          description={`Se eliminará "${deleteTarget?.nameTechnology}" de forma permanente.`}
          onConfirm={async () => {
            if (deleteTarget) {
              await remove(deleteTarget.id);
              setDeleteTarget(null);
            }
          }}
          onCancel={() => setDeleteTarget(null)}
        />
      </motion.div>
    </div>
  );
}
