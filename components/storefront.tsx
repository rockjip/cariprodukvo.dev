'use client'

import { useMemo, useRef, useState } from 'react'
import { Flame, PackageSearch, TrendingUp, X } from 'lucide-react'
import { CHEAP_PRICE_LIMIT, formatRupiah, isCheap, type Product } from '@/lib/products'
import { CATEGORIES, matchesCategory } from '@/lib/categories'
import { SortBar, sortProducts, type SortKey } from './sort-bar'
import { SiteHeader, type QuickAction } from './site-header'
import { HeroBanner } from './hero-banner'
import { CategoryGrid } from './category-grid'
import { BottomNav, type BottomTab } from './bottom-nav'
import { ProductCard, RankedCard } from './product-card'
import { SectionHeader } from './section-header'
import { InfoSection } from './info-section'

type Filter = 'trending' | 'murah' | null

const FILTER_LABELS: Record<Exclude<Filter, null>, string> = {
  trending: 'Produk Trending',
  murah: `Murah (di bawah ${formatRupiah(CHEAP_PRICE_LIMIT)})`,
}

const SORT_LABELS: Record<Exclude<SortKey, 'default'>, string> = {
  termurah: 'Termurah',
  terlaris: 'Terlaris',
  diskon: 'Diskon Terbesar',
}

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export function Storefront({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [filter, setFilter] = useState<Filter>(null)
  const [sort, setSort] = useState<SortKey>('default')
  const [tab, setTab] = useState<BottomTab>('home')
  const inputRef = useRef<HTMLInputElement>(null)

  const trending = useMemo(() => {
    const flagged = products.filter((p) => p.trending)
    return (flagged.length ? flagged : products).slice(0, 12)
  }, [products])

  const mostSearched = useMemo(() => [...products].sort((a, b) => b.terjual - a.terjual).slice(0, 10), [products])

  const isFiltering = query.trim() !== '' || category !== null || filter !== null || sort === 'terlaris'

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const selected = CATEGORIES.find((c) => c.label === category)
    const list = products.filter(
      (p) =>
        (!q || p.nama.toLowerCase().includes(q) || p.kode.toLowerCase().includes(q)) &&
        (!selected || matchesCategory(p, selected)) &&
        (filter !== 'trending' || p.trending) &&
        (filter !== 'murah' || isCheap(p)),
    )
    return sortProducts(list, sort)
  }, [products, query, category, filter, sort])

  const sortedAll = useMemo(() => sortProducts(products, sort), [products, sort])

  const resetFilters = () => {
    setQuery('')
    setCategory(null)
    setFilter(null)
    setSort('default')
  }

  const goHome = () => {
    resetFilters()
    setTab('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showResults = () => requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))

  const handleQuickAction = (action: QuickAction) => {
    if (action === 'home') return goHome()
    if (action === 'cari') {
      setTab('cari')
      inputRef.current?.focus()
      return
    }
    if (action === 'kategori') {
      setTab('kategori')
      setFilter(null)
      setQuery('')
      requestAnimationFrame(() => scrollToId('kategori'))
      return
    }
    if (action === 'terlaris') {
      const turningOff = sort === 'terlaris' && filter === null
      setFilter(null)
      setSort(turningOff ? 'default' : 'terlaris')
      setTab('home')
      showResults()
      return
    }
    const turningOff = filter === action
    setFilter(turningOff ? null : action)
    setSort(action === 'murah' && !turningOff ? 'termurah' : 'default')
    setTab(action === 'trending' ? 'trending' : 'home')
    showResults()
  }

  const handleTab = (next: BottomTab) => {
    if (next === 'info') {
      setTab('info')
      scrollToId('info')
      return
    }
    handleQuickAction(next)
  }

  const handleCategory = (label: string) => {
    setCategory((current) => (current === label ? null : label))
    setFilter(null)
    setTab('kategori')
    showResults()
  }

  const activeQuick: QuickAction =
    filter ?? (sort === 'terlaris' ? 'terlaris' : tab === 'cari' || tab === 'kategori' ? tab : 'home')

  const filterLabels = [
    query.trim() && `"${query.trim()}"`,
    category,
    filter && FILTER_LABELS[filter],
    sort !== 'default' && `Urut: ${SORT_LABELS[sort]}`,
  ].filter(Boolean) as string[]

  return (
    <div className="min-h-dvh bg-background pb-24 md:pb-8">
      <SiteHeader
        query={query}
        onQueryChange={(value) => {
          setQuery(value)
          setTab('cari')
        }}
        inputRef={inputRef}
        active={activeQuick}
        onAction={handleQuickAction}
      />

      <main className="mx-auto flex max-w-6xl flex-col">
        {isFiltering ? (
          <section aria-labelledby="hasil-title" aria-live="polite" className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-2 px-4">
              <h2 id="hasil-title" className="text-lg font-bold text-foreground">
                {results.length} produk ditemukan
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                {filterLabels.map((label) => (
                  <span key={label} className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {label}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>
            <SortBar value={sort} onChange={setSort} />
            {results.length ? (
              <ul className="grid grid-cols-2 gap-3 px-4 sm:grid-cols-3 lg:grid-cols-5">
                {results.map((p) => (
                  <li key={p.kode || p.link} className="flex">
                    <ProductCard product={p} className="w-full" />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
                <PackageSearch className="size-10 text-muted-foreground" aria-hidden="true" />
                <p className="font-semibold text-foreground">Produk tidak ditemukan</p>
                <p className="text-sm text-muted-foreground">Coba kata kunci atau kategori lain.</p>
              </div>
            )}
          </section>
        ) : (
          <>
            <HeroBanner onStart={() => scrollToId('trending')} />

            <section
              id="trending"
              aria-labelledby="trending-title"
              className="flex scroll-mt-32 flex-col gap-3 py-5"
            >
              <SectionHeader
                id="trending-title"
                title="Produk Trending"
                icon={Flame}
                onSeeAll={() => handleQuickAction('trending')}
              />
              <ul className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 scroll-px-4">
                {trending.map((p) => (
                  <li key={p.kode || p.link} className="flex w-44 shrink-0 snap-start sm:w-52">
                    <ProductCard product={p} className="w-full" />
                  </li>
                ))}
              </ul>
            </section>

            <div className="h-2 bg-muted" aria-hidden="true" />
            <CategoryGrid selected={category} onSelect={handleCategory} />
            <div className="h-2 bg-muted" aria-hidden="true" />

            <section aria-labelledby="dicari-title" className="flex flex-col gap-3 py-5">
              <SectionHeader
                id="dicari-title"
                title="Barang yang Lagi Banyak Dicari"
                icon={TrendingUp}
                onSeeAll={() => handleQuickAction('terlaris')}
              />
              <ul className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 scroll-px-4">
                {mostSearched.map((p, i) => (
                  <li key={p.kode || p.link} className="flex">
                    <RankedCard product={p} rank={i + 1} />
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="semua-title" className="flex flex-col gap-3 py-5">
              <SectionHeader id="semua-title" title="Semua Produk" aside={`${products.length} produk`} />
              <SortBar value={sort} onChange={setSort} />
              <ul className="grid grid-cols-2 gap-3 px-4 sm:grid-cols-3 lg:grid-cols-5">
                {sortedAll.map((p) => (
                  <li key={p.kode || p.link} className="flex">
                    <ProductCard product={p} className="w-full" />
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        <InfoSection />
      </main>

      <BottomNav active={tab} onSelect={handleTab} />
    </div>
  )
}
