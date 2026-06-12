import { NextRequest, NextResponse } from "next/server"
import { createOrder, getOrders } from "@/lib/db"

export async function GET() {
  return NextResponse.json(await getOrders())
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  if (!body.customer?.name || !body.items?.length) {
    return NextResponse.json({ error: "customer va items majburiy" }, { status: 400 })
  }
  const order = await createOrder({
    customer: body.customer,
    items: body.items,
    total: Number(body.total ?? 0),
  })
  return NextResponse.json(order, { status: 201 })
}
