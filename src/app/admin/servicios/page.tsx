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
import { FormSeccionServicio } from "@/components/components - admin/cps - servicios/cps/FormSeccionServicio";
import { FormServicio } from "@/components/components - admin/cps - servicios/cps/FormServicio";
import { SeccionServicio, ServicioSoftware } from "@/types";
import { HiOutlinePlus } from "react-icons/hi2";

type SeccionFormValues = {
  titleSection: string;
  categoryService: string;
  descriptionSection: string;
  sectionId: string;
};
type ServicioFormValues = {
  titleService: string;
  descriptionService: string;
  priceService: string;
  serviceCategory: string;
  listCharacter: {
    item: string;
  }[];
};

const primaryBtn =
  "flex items-center gap-2 px-5 py-2.5 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300";

function LoadingSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-12 animate-pulse rounded-2xl bg-white/5" />
      ))}
    </div>
  );
}

export default function ServiciosPage() {
  const {
    data: secciones,
    loading: loadingSecciones,
    create: createSeccion,
    update: updateSeccion,
    remove: removeSeccion,
  } = useAdminCRUD<SeccionServicio>("sections-servicies");
  const [seccionModalOpen, setSeccionModalOpen] = useState(false);
  const [editingSeccion, setEditingSeccion] = useState<SeccionServicio | null>(
    null,
  );
  const [deleteSeccionTarget, setDeleteSeccionTarget] =
    useState<SeccionServicio | null>(null);
  const [seccionSubmitting, setSeccionSubmitting] = useState(false);
  const seccionSubmitRef = useRef<HTMLButtonElement>(null);

  const {
    data: servicios,
    loading: loadingServicios,
    create: createServicio,
    update: updateServicio,
    remove: removeServicio,
  } = useAdminCRUD<ServicioSoftware>("servicios-software");
  const [servicioModalOpen, setServicioModalOpen] = useState(false);
  const [editingServicio, setEditingServicio] =
    useState<ServicioSoftware | null>(null);
  const [deleteServicioTarget, setDeleteServicioTarget] =
    useState<ServicioSoftware | null>(null);
  const [servicioSubmitting, setServicioSubmitting] = useState(false);
  const servicioSubmitRef = useRef<HTMLButtonElement>(null);

  const seccionColumns: ColumnDef<SeccionServicio & Record<string, unknown>>[] =
    [
      { key: "titleSection", header: "Título" },
      { key: "categoryService", header: "Categoría" },
      {
        key: "descriptionSection",
        header: "Descripción",
        render: (item) => (
          <span className="line-clamp-2 max-w-xs text-gray-400">
            {(item as SeccionServicio).descriptionSection}
          </span>
        ),
      },
      { key: "sectionId", header: "ID Sección" },
    ];

  const servicioColumns: ColumnDef<
    ServicioSoftware & Record<string, unknown>
  >[] = [
    { key: "titleService", header: "Título" },
    {
      key: "descriptionService",
      header: "Descripción",
      render: (item) => (
        <span className="line-clamp-2 max-w-xs text-gray-400">
          {(item as ServicioSoftware).descriptionService}
        </span>
      ),
    },
    { key: "priceService", header: "Precio" },
    { key: "serviceCategory", header: "Categoría" },
  ];

  const handleSeccionFormSubmit = async (formData: SeccionFormValues) => {
    setSeccionSubmitting(true);
    try {
      if (editingSeccion) {
        await updateSeccion(editingSeccion.id, formData);
      } else {
        await createSeccion(formData);
      }
      setSeccionModalOpen(false);
      setEditingSeccion(null);
    } finally {
      setSeccionSubmitting(false);
    }
  };

  const handleServicioFormSubmit = async (formData: ServicioFormValues) => {
    setServicioSubmitting(true);
    try {
      if (editingServicio) {
        await updateServicio(editingServicio.id, formData);
      } else {
        await createServicio(formData);
      }
      setServicioModalOpen(false);
      setEditingServicio(null);
    } finally {
      setServicioSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative space-y-10"
      >
        {/* Header */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
            Gestión de portafolio
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Servicios
          </h1>
          <div className="h-px w-16 bg-gradient-to-r from-green-400 to-transparent mt-3" />
        </div>

        {/* Secciones */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              Secciones de servicios
            </h2>
            <button
              onClick={() => {
                setEditingSeccion(null);
                setSeccionModalOpen(true);
              }}
              className={primaryBtn}
            >
              <HiOutlinePlus className="w-4 h-4" /> Nueva sección
            </button>
          </div>
          {loadingSecciones ? (
            <LoadingSkeleton />
          ) : (
            <DataTable<SeccionServicio & Record<string, unknown>>
              columns={seccionColumns}
              data={secciones as (SeccionServicio & Record<string, unknown>)[]}
              searchKey="titleService"
              onEdit={(item) => {
                setEditingSeccion(item as SeccionServicio);
                setSeccionModalOpen(true);
              }}
              onDelete={(item) =>
                setDeleteSeccionTarget(item as SeccionServicio)
              }
            />
          )}
        </section>

        <div className="border-t border-white/5" />

        {/* Servicios */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              Servicios de software
            </h2>
            <button
              onClick={() => {
                setEditingServicio(null);
                setServicioModalOpen(true);
              }}
              className={primaryBtn}
            >
              <HiOutlinePlus className="w-4 h-4" /> Nuevo servicio
            </button>
          </div>
          {loadingServicios ? (
            <LoadingSkeleton />
          ) : (
            <DataTable<ServicioSoftware & Record<string, unknown>>
              columns={servicioColumns}
              data={servicios as (ServicioSoftware & Record<string, unknown>)[]}
              searchKey="titleService"
              onEdit={(item) => {
                setEditingServicio(item as ServicioSoftware);
                setServicioModalOpen(true);
              }}
              onDelete={(item) =>
                setDeleteServicioTarget(item as ServicioSoftware)
              }
            />
          )}
        </section>

        {/* Modals */}
        <FormModal
          title={editingSeccion ? "Editar sección" : "Nueva sección"}
          open={seccionModalOpen}
          onClose={() => {
            setSeccionModalOpen(false);
            setEditingSeccion(null);
          }}
          onSubmit={() => seccionSubmitRef.current?.click()}
          loading={seccionSubmitting}
        >
          <FormSeccionServicio
            key={editingSeccion?.id ?? "new-seccion"}
            defaultValues={
              editingSeccion
                ? {
                    titleSection: editingSeccion.titleSection,
                    categoryService: editingSeccion.categoryService,
                    descriptionSection: editingSeccion.descriptionSection,
                    sectionId: editingSeccion.sectionId,
                  }
                : undefined
            }
            onSubmit={handleSeccionFormSubmit}
            loading={seccionSubmitting}
            submitRef={seccionSubmitRef}
          />
        </FormModal>

        <FormModal
          title={editingServicio ? "Editar servicio" : "Nuevo servicio"}
          open={servicioModalOpen}
          onClose={() => {
            setServicioModalOpen(false);
            setEditingServicio(null);
          }}
          onSubmit={() => servicioSubmitRef.current?.click()}
          loading={servicioSubmitting}
        >
          <FormServicio
            key={editingServicio?.id ?? "new-servicio"}
            defaultValues={
              editingServicio
                ? {
                    titleService: editingServicio.titleService,
                    descriptionService: editingServicio.descriptionService,
                    priceService: editingServicio.priceService,
                    serviceCategory: editingServicio.serviceCategory,
                    listCharacter: editingServicio.listCharacter ?? [],
                  }
                : undefined
            }
            onSubmit={handleServicioFormSubmit}
            loading={servicioSubmitting}
            submitRef={servicioSubmitRef}
          />
        </FormModal>

        <ConfirmDialog
          open={!!deleteSeccionTarget}
          title="¿Eliminar sección?"
          description={`Se eliminará "${deleteSeccionTarget?.titleSection}" de forma permanente.`}
          onConfirm={async () => {
            if (deleteSeccionTarget) {
              await removeSeccion(deleteSeccionTarget.id);
              setDeleteSeccionTarget(null);
            }
          }}
          onCancel={() => setDeleteSeccionTarget(null)}
        />

        <ConfirmDialog
          open={!!deleteServicioTarget}
          title="¿Eliminar servicio?"
          description={`Se eliminará "${deleteServicioTarget?.titleService}" de forma permanente.`}
          onConfirm={async () => {
            if (deleteServicioTarget) {
              await removeServicio(deleteServicioTarget.id);
              setDeleteServicioTarget(null);
            }
          }}
          onCancel={() => setDeleteServicioTarget(null)}
        />
      </motion.div>
    </div>
  );
}
