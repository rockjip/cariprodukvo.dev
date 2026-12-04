'use client'

import { ArrowDownWideNarrow, BadgePercent, Sparkles, Tag } from 'lucide-react'
import type { Product } from '@/lib/products'
import { cn } from '@/lib/utils'

export type SortKey = 'default' | 'termurah' | 'terlaris' | 'diskon'

const OPTIONS: { id: SortKey; label: string; icon: typeof Tag }[] = [
  { id: 'default', label: 'Relevan', icon: ArrowDownWideNarrow },
  { id: 'termurah', label: 'Termurah', icon: Tag },
  { id: 'terlaris', label: 'Terlaris', icon: Sparkles },
  { id: 'diskon', label: 'Diskon Terbesar', icon: BadgePercent },
]

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  if (sort === 'termurah') return [...list].sort((a, b) => a.harga - b.harga)
  if (sort === 'terlaris') return [...list].sort((a, b) => b.terjual - a.terjual)
  if (sort === 'diskon') return [...list].sort((a, b) => b.diskon - a.diskon)
  return list
}

export function SortBar({ value, onChange }: { value: SortKey; onChange: (next: SortKey) => void }) {
  return (
    <div role="group" aria-label="Urutkan produk" className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4">
      <span className="shrink-0 text-xs font-medium text-muted-foreground">Urutkan:</span>
      {OPTIONS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          aria-pressed={value === id}
          className={cn(
            'flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors',
            value === id
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-background text-foreground hover:border-primary hover:text-primary',
          )}
        >
          <Icon className="size-3.5" aria-hidden="true" />
          {label}
        </button>
      ))}
    </div>
  )
}
