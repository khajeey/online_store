import { getProducts } from "@/lib/db"
import Shop from "@/components/Shop"

export const dynamic = "force-dynamic"

export default async function Home() {
  const products = await getProducts()
  return <Shop products={products} />
}
