"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { RefObject } from "react";
import { FormField } from "@/components/components - globales/lib - UI personalizada/FormField";

// ─── Schema ────────────────────────────────────────────────────────────────

const formSchema = z.object({
  titleSection: z.string().min(1, "El título es obligatorio"),
  categoryService: z.string().min(1, "La categoría es obligatoria"),
  descriptionSection: z.string().min(1, "La descripción es obligatoria"),
  sectionId: z.string().min(1, "El ID de sección es obligatorio"),
});

type FormValues = z.infer<typeof formSchema>;

// ─── Props ─────────────────────────────────────────────────────────────────

interface FormSeccionServicioProps {
  defaultValues?: Partial<FormValues>;
  onSubmit: (data: FormValues) => void | Promise<void>;
  loading?: boolean;
  submitRef?: RefObject<HTMLButtonElement | null>;
}

// ─── Classes ───────────────────────────────────────────────────────────────

const inputClass =
  "w-full rounded-xl border border-white/8 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/20 focus:outline-none transition-all duration-200";
const submitBtnClass =
  "w-full px-6 py-3 bg-green-400 text-black font-semibold text-sm rounded-xl hover:bg-green-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100";

// ─── Component ─────────────────────────────────────────────────────────────

export function FormSeccionServicio({
  defaultValues,
  onSubmit,
  loading = false,
  submitRef,
}: FormSeccionServicioProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      titleSection: "",
      categoryService: "",
      descriptionSection: "",
      sectionId: "",
      ...defaultValues,
    },
    mode: "onChange",
  });

  const title_section = watch("titleSection");
  const category_service = watch("categoryService");
  const description_section = watch("descriptionSection");
  const section_id = watch("sectionId");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField
        label="Título"
        error={errors.titleSection?.message}
        isValid={!!title_section && !errors.titleSection}
        required
      >
        <input
          {...register("titleSection")}
          placeholder="Título de la sección"
          className={inputClass}
        />
      </FormField>

      <FormField
        label="Categoría"
        error={errors.categoryService?.message}
        isValid={!!category_service && !errors.categoryService}
        required
      >
        <input
          {...register("categoryService")}
          placeholder="Ej: Desarrollo Web"
          className={inputClass}
        />
      </FormField>

      <FormField
        label="Descripción"
        error={errors.descriptionSection?.message}
        isValid={!!description_section && !errors.descriptionSection}
        required
      >
        <div className="space-y-1">
          <textarea
            {...register("descriptionSection")}
            rows={3}
            placeholder="Descripción de la sección"
            className={`${inputClass} resize-none`}
          />
          <p className="text-xs text-gray-500">
            {description_section?.length ?? 0} caracteres
          </p>
        </div>
      </FormField>

      <FormField
        label="ID de Sección"
        error={errors.sectionId?.message}
        isValid={!!section_id && !errors.sectionId}
        required
      >
        <input
          {...register("sectionId")}
          placeholder="Ej: web-development"
          className={inputClass}
        />
      </FormField>

      <button
        ref={submitRef}
        type="submit"
        disabled={loading}
        className={submitRef ? "hidden" : submitBtnClass}
      >
        {loading ? "Guardando..." : "Guardar"}
      </button>
    </form>
  );
}
