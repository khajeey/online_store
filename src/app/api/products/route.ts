import { NextRequest, NextResponse } from "next/server"
import { createProduct, getProducts } from "@/lib/db"

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.toLowerCase()
  const category = request.nextUrl.searchParams.get("category")
  let products = await getProducts()
  if (q) {
    products = products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    )
  }
  if (category) products = products.filter((p) => p.category === category)
  return NextResponse.json(products)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  if (!body.name || body.price == null) {
    return NextResponse.json({ error: "name va price majburiy" }, { status: 400 })
  }
  const product = await createProduct({
    name: body.name,
    description: body.description ?? "",
    price: Number(body.price),
    category: body.category ?? "Texnika",
    image: body.image ?? "",
    stock: Number(body.stock ?? 0),
  })
  return NextResponse.json(product, { status: 201 })
}
