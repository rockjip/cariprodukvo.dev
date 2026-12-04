import { CATEGORIES } from '@/lib/categories'
import { cn } from '@/lib/utils'
import { SectionHeader } from './section-header'

type Props = {
  selected: string | null
  onSelect: (label: string) => void
}

export function CategoryGrid({ selected, onSelect }: Props) {
  return (
    <section id="kategori" aria-labelledby="kategori-title" className="flex scroll-mt-32 flex-col gap-4 py-5">
      <SectionHeader id="kategori-title" title="Kategori Pilihan" aside={`${CATEGORIES.length} Kategori Populer`} />
      <ul className="grid grid-cols-4 gap-x-2 gap-y-5 px-3 sm:grid-cols-8">
        {CATEGORIES.map(({ label, icon: Icon }) => {
          const isActive = selected === label
          return (
            <li key={label}>
              <button
                type="button"
                onClick={() => onSelect(label)}
                aria-pressed={isActive}
                className="group flex w-full flex-col items-center gap-2"
              >
                <span
                  className={cn(
                    'flex size-14 items-center justify-center rounded-2xl transition-colors',
                    isActive ? 'bg-primary text-primary-foreground' : 'bg-muted text-primary group-hover:bg-accent',
                  )}
                >
                  <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="line-clamp-2 text-center text-xs font-medium leading-4 text-foreground">{label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
