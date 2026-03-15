"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { RefObject } from "react";
import { FormField } from "@/components/components - globales/lib - UI personalizada/FormField";

// ─── Schema ────────────────────────────────────────────────────────────────

const formSchema = z.object({
  title: z.string().min(1, "El título es obligatorio"),
  description: z.string().min(1, "La descripción es obligatoria"),
  image_url: z
    .string()
    .url("Debe ser una URL válida")
    .or(z.literal(""))
    .nullable()
    .optional(),
  link_githud: z
    .string()
    .url("Debe ser una URL válida")
    .or(z.literal(""))
    .nullable()
    .optional(),
  link_proyect: z
    .string()
    .url("Debe ser una URL válida")
    .or(z.literal(""))
    .nullable()
    .optional(),
  client_id: z.string().nullable().optional(),
  technology: z.array(z.object({ name: z.string() })),
});

type FormValues = z.infer<typeof formSchema>;

// ─── Props ─────────────────────────────────────────────────────────────────

interface FormProyectoProps {
  type: "web" | "mobile";
  defaultValues?: Partial<FormValues>;
  availableTechnologies?: string[];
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

export function FormProyecto({
  type,
  defaultValues,
  availableTechnologies = [],
  onSubmit,
  loading = false,
  submitRef,
}: FormProyectoProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      image_url: "",
      link_githud: "",
      link_proyect: "",
      client_id: "",
      technology: [],
      ...defaultValues,
    },
    mode: "onChange",
  });

  const title = watch("title");
  const description = watch("description");
  const image_url = watch("image_url");
  const link_githud = watch("link_githud");
  const link_proyect = watch("link_proyect");
  const client_id = watch("client_id");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField
        label="Título"
        error={errors.title?.message}
        isValid={!!title && !errors.title}
        required
      >
        <input
          {...register("title")}
          placeholder="Nombre del proyecto"
          className={inputClass}
        />
      </FormField>

      <FormField
        label="Descripción"
        error={errors.description?.message}
        isValid={!!description && !errors.description}
        required
      >
        <div className="space-y-1">
          <textarea
            {...register("description")}
            rows={3}
            placeholder="Descripción del proyecto"
            className={`${inputClass} resize-none`}
          />
          <p className="text-xs text-gray-500">
            {description?.length ?? 0} caracteres
          </p>
        </div>
      </FormField>

      <FormField
        label="URL de imagen"
        error={errors.image_url?.message}
        isValid={!!image_url && !errors.image_url}
      >
        <input
          {...register("image_url")}
          placeholder="https://..."
          className={inputClass}
        />
      </FormField>

      <FormField
        label="Enlace GitHub"
        error={errors.link_githud?.message}
        isValid={!!link_githud && !errors.link_githud}
      >
        <input
          {...register("link_githud")}
          placeholder="https://github.com/..."
          className={inputClass}
        />
      </FormField>

      <FormField
        label="Enlace del proyecto"
        error={errors.link_proyect?.message}
        isValid={!!link_proyect && !errors.link_proyect}
      >
        <input
          {...register("link_proyect")}
          placeholder="https://..."
          className={inputClass}
        />
      </FormField>

      {type === "web" && (
        <FormField
          label="ID Cliente"
          error={errors.client_id?.message}
          isValid={!!client_id && !errors.client_id}
        >
          <input
            {...register("client_id")}
            placeholder="UUID del cliente"
            className={inputClass}
          />
        </FormField>
      )}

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
