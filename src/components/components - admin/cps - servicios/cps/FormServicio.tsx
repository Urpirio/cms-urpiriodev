"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { RefObject } from "react";
import { TagInput } from "@/components/components - globales/lib - UI personalizada/TagInput";
import { FormField } from "@/components/components - globales/lib - UI personalizada/FormField";

// ─── Schema ────────────────────────────────────────────────────────────────

const formSchema = z.object({
  titleService: z.string().min(1, "El título es obligatorio"),
  descriptionService: z.string().min(1, "La descripción es obligatoria"),
  priceService: z.string().min(1, "El precio es obligatorio"),
  serviceCategory: z.string().min(1, "La categoría es obligatoria"),
  listCharacter: z.array(z.object({ item: z.string() })),
});

type FormValues = z.infer<typeof formSchema>;

// ─── Props ─────────────────────────────────────────────────────────────────

interface FormServicioProps {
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

export function FormServicio({
  defaultValues,
  onSubmit,
  loading = false,
  submitRef,
}: FormServicioProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      titleService: "",
      descriptionService: "",
      priceService: "",
      serviceCategory: "",
      listCharacter: [],
      ...defaultValues,
    },
    mode: "onChange",
  });

  const titleService = watch("titleService");
  const descriptionService = watch("descriptionService");
  const priceService = watch("priceService");
  const serviceCategory = watch("serviceCategory");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField
        label="Título"
        error={errors.titleService?.message}
        isValid={!!titleService && !errors.titleService}
        required
      >
        <input
          {...register("titleService")}
          placeholder="Nombre del servicio"
          className={inputClass}
        />
      </FormField>

      <FormField
        label="Descripción"
        error={errors.descriptionService?.message}
        isValid={!!descriptionService && !errors.descriptionService}
        required
      >
        <div className="space-y-1">
          <textarea
            {...register("descriptionService")}
            rows={3}
            placeholder="Descripción del servicio"
            className={`${inputClass} resize-none`}
          />
          <p className="text-xs text-gray-500">
            {descriptionService?.length ?? 0} caracteres
          </p>
        </div>
      </FormField>

      <FormField
        label="Precio"
        error={errors.priceService?.message}
        isValid={!!priceService && !errors.priceService}
        required
      >
        <input
          {...register("priceService")}
          placeholder="Ej: $500 / mes"
          className={inputClass}
        />
      </FormField>

      <FormField
        label="Categoría"
        error={errors.serviceCategory?.message}
        isValid={!!serviceCategory && !errors.serviceCategory}
        required
      >
        <input
          {...register("serviceCategory")}
          placeholder="Ej: Desarrollo Web"
          className={inputClass}
        />
      </FormField>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
          Características
        </label>
        <Controller
          name="listCharacter"
          control={control}
          render={({ field }) => (
            <TagInput
              tags={field.value.map((c) => c.item)}
              onAdd={(tag) =>
                field.onChange([
                  ...field.value,
                  { id: Date.now(), titulo: tag },
                ])
              }
              onRemove={(index) =>
                field.onChange(field.value.filter((_, i) => i !== index))
              }
              placeholder="Añadir característica..."
            />
          )}
        />
        {errors.listCharacter && (
          <p className="text-xs text-red-400">
            {errors.listCharacter.message}
          </p>
        )}
      </div>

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
