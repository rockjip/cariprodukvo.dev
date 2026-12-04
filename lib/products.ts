export type Product = {
  kode: string
  nama: string
  kategori: string
  harga: number
  gambar: string
  link: string
  hargaCoret: number
  diskon: number
  rating: number
  terjual: number
  trending: boolean
  murah: boolean
}

export const REVALIDATE_SECONDS = 60
export const CHEAP_PRICE_LIMIT = 50_000

export const isCheap = (p: Product) => p.murah || (p.harga > 0 && p.harga < CHEAP_PRICE_LIMIT)

function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false

  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        field += char
      }
      continue
    }
    if (char === '"') inQuotes = true
    else if (char === ',') {
      row.push(field)
      field = ''
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && text[i + 1] === '\n') i++
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else field += char
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field)
    rows.push(row)
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ''))
}

const toInt = (value = '') => Number.parseInt(value.replace(/[^\d]/g, ''), 10) || 0
const toFloat = (value = '') => Number.parseFloat(value.replace(',', '.').replace(/[^\d.]/g, '')) || 0
const toBool = (value = '') => ['ya', 'yes', 'true', '1', 'y', 'trending'].includes(value.trim().toLowerCase())

export function rowsToProducts(csv: string): Product[] {
  const [header, ...rows] = parseCsv(csv)
  if (!header) return []
  const index = Object.fromEntries(header.map((h, i) => [h.trim().toLowerCase(), i]))
  const get = (row: string[], key: string) => (row[index[key]] ?? '').trim()

  return rows
    .filter((row) => get(row, 'status').toLowerCase() === 'aktif')
    .map((row) => {
      const harga = toInt(get(row, 'harga'))
      const hargaCoret = toInt(get(row, 'harga_coret'))
      let diskon = toInt(get(row, 'diskon'))
      if (!diskon && hargaCoret > harga && harga > 0) {
        diskon = Math.round(((hargaCoret - harga) / hargaCoret) * 100)
      }
      return {
        kode: get(row, 'kode'),
        nama: get(row, 'nama'),
        kategori: get(row, 'kategori'),
        harga,
        gambar: get(row, 'gambar'),
        link: get(row, 'link'),
        hargaCoret,
        diskon,
        rating: toFloat(get(row, 'rating')),
        terjual: toInt(get(row, 'terjual')),
        trending: toBool(get(row, 'trending')),
        murah: get(row, 'murah').toLowerCase() === 'ya',
      }
    })
    .filter((p) => p.nama && p.link)
}

const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vT2e9OYX8P9byXHnNhWbKEau9XTOpSqlWelZ2OnoLrWt3Fjek5imIGdl7eAwWfQSc7WSp4sQLXQXwct/pub?gid=0&single=true&output=csv'

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(process.env.SHEET_CSV_URL || SHEET_CSV_URL, {
      next: { revalidate: REVALIDATE_SECONDS },
    })
    if (!res.ok) throw new Error(`Sheet responded ${res.status}`)
    return rowsToProducts(await res.text())
  } catch (error) {
    console.error('Gagal memuat Google Sheet:', error)
    return []
  }
}

export const formatRupiah = (value: number) => `Rp ${new Intl.NumberFormat('id-ID').format(value)}`

export const formatSold = (value: number) =>
  value >= 1000 ? `${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 }).format(value / 1000)}rb` : String(value)
