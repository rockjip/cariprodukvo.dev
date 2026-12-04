import { ShoppingBag, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatRupiah, type Product } from '@/lib/products'

export function ProductImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn('relative aspect-square overflow-hidden bg-muted', className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="size-full object-cover"
        />
      ) : null}
    </div>
  )
}

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm',
        className,
      )}
    >
      <div className="relative">
        <ProductImage src={product.gambar} alt={product.nama} />
        {product.diskon > 0 && (
          <span className="absolute left-2 top-2 rounded-md bg-sale px-2 py-0.5 text-xs font-bold text-primary-foreground">
            {product.diskon}% OFF
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="line-clamp-2 min-h-10 text-sm font-medium leading-5 text-foreground">{product.nama}</h3>
        {(product.rating > 0 || product.terjual > 0) && (
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="size-3.5 fill-star text-star" aria-hidden="true" />
            <span className="font-semibold text-foreground">{product.rating.toFixed(1)}</span>
            <span aria-hidden="true">{'•'}</span>
            <span>{new Intl.NumberFormat('id-ID').format(product.terjual)} terjual</span>
          </p>
        )}
        <div className="mt-auto flex flex-col">
          {product.hargaCoret > product.harga && (
            <span className="text-xs text-muted-foreground line-through">{formatRupiah(product.hargaCoret)}</span>
          )}
          <span className="text-base font-bold text-primary">{formatRupiah(product.harga)}</span>
        </div>
        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          className="mt-1 flex items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ShoppingBag className="size-4" aria-hidden="true" />
          Lihat di Shopee
          <span className="sr-only">: {product.nama}</span>
        </a>
      </div>
    </article>
  )
}

export function RankedCard({ product, rank }: { product: Product; rank: number }) {
  return (
    <a
      href={product.link}
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      className="group flex w-28 shrink-0 snap-start flex-col gap-1.5 sm:w-36"
    >
      <div className="relative overflow-hidden rounded-xl border border-border">
        <ProductImage src={product.gambar} alt={product.nama} className="transition-transform group-hover:scale-105" />
        <span className="absolute left-1.5 top-1.5 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {rank}
        </span>
      </div>
      <span className="line-clamp-2 text-xs font-medium leading-4 text-foreground">{product.nama}</span>
      <span className="text-sm font-bold text-primary">{formatRupiah(product.harga)}</span>
    </a>
  )
}
