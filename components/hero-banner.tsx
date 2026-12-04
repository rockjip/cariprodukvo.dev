import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function HeroBanner({ onStart }: { onStart: () => void }) {
  return (
    <section aria-labelledby="hero-title" className="px-4 pt-4">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-brand-end text-primary-foreground shadow-md">
        <div className="absolute inset-y-0 right-0 w-2/5 sm:w-1/2">
          <Image
            src="/images/hero-wardrobe.png"
            alt=""
            fill
            priority
            sizes="(min-width: 640px) 50vw, 40vw"
            className="object-cover opacity-90 [mask-image:linear-gradient(to_right,transparent,black_45%)]"
          />
        </div>
        <div className="relative flex max-w-[65%] flex-col items-start gap-3 p-5 sm:max-w-md sm:p-8">
          <span className="rounded-full bg-primary-foreground/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
            Rekomendasi Shopee
          </span>
          <h1 id="hero-title" className="text-2xl font-extrabold leading-tight text-balance sm:text-4xl">
            Temukan <span className="text-star">Produk Terbaik</span> dari Shopee
          </h1>
          <p className="text-sm leading-relaxed text-primary-foreground/90 text-pretty">
            Rekomendasi pilihan, harga termurah, langsung ke Shopee!
          </p>
          <button
            type="button"
            onClick={onStart}
            className="mt-1 flex items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-bold text-primary shadow-sm transition-transform hover:scale-[1.03]"
          >
            Mulai Belanja
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
