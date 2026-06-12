import { promises as fs } from "fs"
import path from "path"
import { Order, Product } from "./types"

const dataDir = path.join(process.cwd(), "data")

async function readJson<T>(file: string): Promise<T> {
  const raw = await fs.readFile(path.join(dataDir, file), "utf-8")
  return JSON.parse(raw) as T
}

async function writeJson(file: string, value: unknown) {
  await fs.writeFile(path.join(dataDir, file), JSON.stringify(value, null, 2))
}

export async function getProducts(): Promise<Product[]> {
  return readJson<Product[]>("products.json")
}

export async function getProduct(id: string) {
  const products = await getProducts()
  return products.find((p) => p.id === id) ?? null
}

export async function createProduct(input: Omit<Product, "id" | "createdAt">): Promise<Product> {
  const products = await getProducts()
  const product: Product = { ...input, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
  products.unshift(product)
  await writeJson("products.json", products)
  return product
}

export async function updateProduct(id: string, input: Partial<Product>) {
  const products = await getProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index === -1) return null
  products[index] = { ...products[index], ...input, id }
  await writeJson("products.json", products)
  return products[index]
}

export async function deleteProduct(id: string) {
  const products = await getProducts()
  const next = products.filter((p) => p.id !== id)
  if (next.length === products.length) return false
  await writeJson("products.json", next)
  return true
}

export async function getOrders(): Promise<Order[]> {
  return readJson<Order[]>("orders.json")
}

export async function createOrder(input: Omit<Order, "id" | "createdAt" | "status">): Promise<Order> {
  const orders = await getOrders()
  const order: Order = { ...input, id: crypto.randomUUID(), status: "yangi", createdAt: new Date().toISOString() }
  orders.unshift(order)
  await writeJson("orders.json", orders)
  return order
}
