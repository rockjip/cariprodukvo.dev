import { Flame, House, LayoutGrid, Search, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

export type BottomTab = 'home' | 'cari' | 'kategori' | 'trending' | 'info'

const TABS: { id: BottomTab; label: string; icon: typeof House }[] = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'cari', label: 'Cari', icon: Search },
  { id: 'kategori', label: 'Kategori', icon: LayoutGrid },
  { id: 'trending', label: 'Trending', icon: Flame },
  { id: 'info', label: 'Info', icon: ShieldCheck },
]

export function BottomNav({ active, onSelect }: { active: BottomTab; onSelect: (tab: BottomTab) => void }) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="flex">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => onSelect(id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex w-full flex-col items-center gap-1 py-2.5 text-xs',
                  isActive ? 'font-semibold text-primary' : 'text-muted-foreground',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
