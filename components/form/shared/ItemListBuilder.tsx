'use client'

import { useState } from 'react'

interface ItemListBuilderProps {
  items: string[]
  onChange: (items: string[]) => void
  placeholder?: string
}

export default function ItemListBuilder({
  items,
  onChange,
  placeholder = 'e.g. Sofa, Washing Machine…',
}: ItemListBuilderProps) {
  const [input, setInput] = useState('')

  const addItem = () => {
    const trimmed = input.trim()
    if (!trimmed || items.includes(trimmed)) return
    onChange([...items, trimmed])
    setInput('')
  }

  const removeItem = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx))
  }

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addItem()
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          id="item-input"
          placeholder={placeholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          className="flex-1"
        />
        <button
          type="button"
          id="item-add-btn"
          onClick={addItem}
          disabled={!input.trim()}
          className="btn-primary px-4 py-2 text-sm rounded-xl shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          + Add
        </button>
      </div>

      {items.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 bg-orange-50 border border-brand-orange/30 text-brand-orange text-xs font-semibold px-3 py-1.5 rounded-full"
            >
              {item}
              <button
                type="button"
                onClick={() => removeItem(i)}
                aria-label={`Remove ${item}`}
                className="ml-0.5 text-brand-orange/60 hover:text-brand-orange transition-colors"
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      )}

      {items.length === 0 && (
        <p className="text-xs text-brand-grey-mid">Add items one by one — press Enter or click Add</p>
      )}
    </div>
  )
}
