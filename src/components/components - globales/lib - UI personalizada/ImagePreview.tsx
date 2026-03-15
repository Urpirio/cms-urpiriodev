"use client"

import { ImageOff } from "lucide-react"

interface ImagePreviewProps {
  url: string | null
  alt?: string
}

export function ImagePreview({ url, alt = "Vista previa" }: ImagePreviewProps) {
  if (!url) {
    return (
      <div className="flex h-40 w-full items-center justify-center rounded-md border border-white/10 bg-[#0d0d0d] text-white/30">
        <div className="flex flex-col items-center gap-2">
          <ImageOff size={24} />
          <span className="text-xs">Sin imagen</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-40 w-full overflow-hidden rounded-md border border-white/10 bg-[#0d0d0d]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt={alt}
        className="h-full w-full object-cover"
        onError={(e) => {
          const target = e.currentTarget
          target.style.display = "none"
          const parent = target.parentElement
          if (parent) {
            parent.innerHTML = `
              <div class="flex h-full w-full items-center justify-center text-white/30">
                <span class="text-xs">Error al cargar imagen</span>
              </div>
            `
          }
        }}
      />
    </div>
  )
}
