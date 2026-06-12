import { NextRequest, NextResponse } from "next/server"
import { deleteProduct, getProduct, updateProduct } from "@/lib/db"

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) return NextResponse.json({ error: "topilmadi" }, { status: 404 })
  return NextResponse.json(product)
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json()
  const product = await updateProduct(id, body)
  if (!product) return NextResponse.json({ error: "topilmadi" }, { status: 404 })
  return NextResponse.json(product)
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const ok = await deleteProduct(id)
  if (!ok) return NextResponse.json({ error: "topilmadi" }, { status: 404 })
  return NextResponse.json({ ok: true })
}
