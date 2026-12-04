import {
  Baby,
  BookOpen,
  Car,
  Dumbbell,
  Flame,
  Gamepad2,
  Gift,
  House,
  PawPrint,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Tag,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { Product } from './products'

export type Category = {
  label: string
  icon: LucideIcon
  match?: (product: Product) => boolean
}

export const CATEGORIES: Category[] = [
  { label: 'Fashion', icon: Shirt },
  { label: 'Kecantikan & Perawatan', icon: Sparkles },
  { label: 'Rumah Tangga', icon: House },
  { label: 'Dapur', icon: UtensilsCrossed },
  { label: 'Elektronik & Gadget', icon: Smartphone },
  { label: 'Otomotif', icon: Car },
  { label: 'Ibu, Bayi & Anak', icon: Baby },
  { label: 'Hewan & Pet Shop', icon: PawPrint },
  { label: 'Olahraga & Outdoor', icon: Dumbbell },
  { label: 'Gaming & Hobi', icon: Gamepad2 },
  { label: 'Tools & Peralatan', icon: Wrench },
  { label: 'Buku & Edukasi', icon: BookOpen },
  { label: 'Hadiah & Aksesoris', icon: Gift },
  { label: 'Kebutuhan Sehari-hari', icon: ShoppingBasket },
  { label: 'Terlaris & Trending', icon: Flame, match: (p) => p.trending },
  { label: 'Promo & Harga Spesial', icon: Tag, match: (p) => p.diskon > 0 },
]

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')

export function matchesCategory(product: Product, category: Category) {
  if (category.match) return category.match(product)
  const productCategory = normalize(product.kategori)
  const label = normalize(category.label)
  const firstWord = normalize(category.label.split(/[ ,&]/)[0])
  return productCategory === label || productCategory.startsWith(firstWord) || label.startsWith(productCategory)
}
