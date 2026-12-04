import { Storefront } from '@/components/storefront'
import { getProducts } from '@/lib/products'

export const revalidate = 60

export default async function Page() {
  const products = await getProducts()
  return <Storefront products={products} />
}
