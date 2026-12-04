'use client'

import type { RefObject } from 'react'
import { ArrowRight, BadgePercent, Flame, House, LayoutGrid, Search, ShoppingBag, Sparkles, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export type QuickAction = 'home' | 'cari' | 'kategori' | 'trending' | 'murah' | 'terlaris'

const QUICK_NAV: { id: QuickAction; label: string; icon: typeof House }[] = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'cari', label: 'Cari', icon: Search },
  { id: 'kategori', label: 'Kategori', icon: LayoutGrid },
  { id: 'trending', label: 'Trending', icon: Flame },
  { id: 'murah', label: 'Murah', icon: BadgePercent },
  { id: 'terlaris', label: 'Terlaris', icon: Sparkles },
]

type Props = {
  query: string
  onQueryChange: (value: string) => void
  inputRef: RefObject<HTMLInputElement | null>
  active: QuickAction
  onAction: (action: QuickAction) => void
}

export function SiteHeader({ query, onQueryChange, inputRef, active, onAction }: Props) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 pb-2 pt-3">
        <button
          type="button"
          onClick={() => onAction('home')}
          className="flex shrink-0 items-center gap-2"
          aria-label="CariProduk, kembali ke beranda"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-brand-end text-primary-foreground shadow-sm">
            <ShoppingBag className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col items-start leading-none">
            <span className="text-lg font-extrabold tracking-tight">
              <span className="text-foreground">Cari</span>
              <span className="text-primary">Produk</span>
            </span>
            <span className="text-[11px] font-medium tracking-wide text-muted-foreground">recommended</span>
          </span>
        </button>

        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            inputRef.current?.blur()
          }}
          className="relative flex-1"
        >
          <label htmlFor="search" className="sr-only">
            Cari produk berdasarkan nama atau kode
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="search"
            type="search"
            inputMode="search"
            autoComplete="off"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Cari chopper, rak dapur, dll..."
            className="h-10 w-full rounded-full bg-secondary pl-9 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-2 focus:outline-ring [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
              aria-label="Hapus pencarian"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : (
            <ArrowRight
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          )}
        </form>
      </div>

      <nav aria-label="Navigasi cepat" className="mx-auto max-w-6xl">
        <ul className="no-scrollbar flex items-stretch justify-between gap-1 overflow-x-auto px-2 pb-2">
          {QUICK_NAV.map(({ id, label, icon: Icon }) => (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => onAction(id)}
                aria-pressed={active === id}
                className={cn(
                  'flex w-full min-w-14 flex-col items-center gap-1 rounded-lg px-1 py-1.5 text-xs transition-colors',
                  active === id ? 'font-semibold text-primary' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className="size-5 text-primary" aria-hidden="true" />
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
