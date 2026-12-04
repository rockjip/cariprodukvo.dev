import { ShieldCheck } from 'lucide-react'

export function InfoSection() {
  return (
    <section id="info" aria-labelledby="info-title" className="mx-4 mt-6 scroll-mt-32 rounded-2xl bg-muted p-5">
      <h2 id="info-title" className="flex items-center gap-2 text-base font-bold text-foreground">
        <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
        Tentang CariProduk
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
        CariProduk merangkum rekomendasi produk pilihan dari Shopee. Semua tombol &quot;Lihat di Shopee&quot; adalah
        tautan afiliasi: kamu tetap membeli langsung di Shopee dengan harga yang sama, dan kami mungkin menerima komisi
        kecil yang membantu situs ini tetap gratis.
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        {'Harga & stok dapat berubah sewaktu-waktu. Cek detail terbaru di halaman Shopee.'}
      </p>
    </section>
  )
}
