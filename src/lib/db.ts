import { promises as fs } from "fs"
import path from "path"
import { Order, Product, Role, User } from "./types"

const seedDir = path.join(process.cwd(), "data")
const writableDir = process.env.DATA_DIR || (process.env.VERCEL ? "/tmp/dokon-data" : seedDir)

async function ensureFile(file: string) {
  if (writableDir === seedDir) return
  const target = path.join(writableDir, file)
  try {
    await fs.access(target)
  } catch {
    await fs.mkdir(writableDir, { recursive: true })
    let seed = "[]"
    try {
      seed = await fs.readFile(path.join(seedDir, file), "utf-8")
    } catch {}
    await fs.writeFile(target, seed)
  }
}

async function readJson<T>(file: string): Promise<T> {
  await ensureFile(file)
  const raw = await fs.readFile(path.join(writableDir, file), "utf-8")
  return JSON.parse(raw) as T
}

async function writeJson(file: string, value: unknown) {
  await ensureFile(file)
  await fs.writeFile(path.join(writableDir, file), JSON.stringify(value, null, 2))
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

export async function getUsers(): Promise<User[]> {
  return readJson<User[]>("users.json")
}

export async function findUser(login: string) {
  const users = await getUsers()
  const normalized = login.trim().toLowerCase()
  return users.find((u) => u.login.toLowerCase() === normalized) ?? null
}

export async function createUser(input: { login: string; code: string; role: Role }) {
  const users = await getUsers()
  const login = input.login.trim()
  if (users.some((u) => u.login.toLowerCase() === login.toLowerCase())) {
    return null
  }
  const user: User = {
    id: crypto.randomUUID(),
    login,
    code: input.code,
    role: input.role,
    createdAt: new Date().toISOString(),
  }
  users.push(user)
  await writeJson("users.json", users)
  return user
}
