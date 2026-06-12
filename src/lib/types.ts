export type Category = "Texnika" | "Kiyim" | "Uy-ro'zg'or" | "Aksessuar"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: Category
  image: string
  stock: number
  createdAt: string
}

export interface OrderItem {
  productId: string
  name: string
  price: number
  qty: number
}

export interface Order {
  id: string
  customer: { name: string; phone: string }
  items: OrderItem[]
  total: number
  status: string
  createdAt: string
}
