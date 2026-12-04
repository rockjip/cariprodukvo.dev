import { ChevronRight, type LucideIcon } from 'lucide-react'

type Props = {
  id: string
  title: string
  icon?: LucideIcon
  aside?: string
  onSeeAll?: () => void
}

export function SectionHeader({ id, title, icon: Icon, aside, onSeeAll }: Props) {
  return (
    <div className="flex items-center justify-between gap-3 px-4">
      <h2 id={id} className="flex items-center gap-2 text-lg font-bold text-foreground text-balance">
        {Icon && <Icon className="size-5 text-primary" aria-hidden="true" />}
        {title}
      </h2>
      {onSeeAll ? (
        <button
          type="button"
          onClick={onSeeAll}
          className="flex shrink-0 items-center text-sm font-semibold text-primary hover:underline"
        >
          Lihat Semua
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      ) : aside ? (
        <span className="shrink-0 text-xs text-muted-foreground">{aside}</span>
      ) : null}
    </div>
  )
}
