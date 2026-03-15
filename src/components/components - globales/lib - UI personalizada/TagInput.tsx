"use client"

import { useState, KeyboardEvent } from "react"
import { X } from "lucide-react"

interface TagInputProps {
  tags: string[]
  onAdd: (tag: string) => void
  onRemove: (index: number) => void
  placeholder?: string
}

export function TagInput({ tags, onAdd, onRemove, placeholder = "Añadir..." }: TagInputProps) {
  const [input, setInput] = useState("")

  const addTag = () => {
    const trimmed = input.trim().replace(/,$/, "")
    if (trimmed && !tags.includes(trimmed)) {
      onAdd(trimmed)
    }
    setInput("")
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault()
      addTag()
    }
  }

  return (
    <div className="flex flex-wrap gap-2 rounded-md border border-white/10 bg-[#0d0d0d] p-2 focus-within:border-green-400 focus-within:ring-1 focus-within:ring-green-400">
      {tags.map((tag, i) => (
        <span
          key={i}
          className="flex items-center gap-1 rounded-full bg-green-400/10 px-2.5 py-0.5 text-xs text-green-400"
        >
          {tag}
          <button
            type="button"
            onClick={() => onRemove(i)}
            className="ml-0.5 rounded-full p-0.5 hover:bg-green-400/20 focus:outline-none"
            aria-label={`Eliminar ${tag}`}
          >
            <X size={10} />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        placeholder={tags.length === 0 ? placeholder : ""}
        className="min-w-[120px] flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
      />
    </div>
  )
}
