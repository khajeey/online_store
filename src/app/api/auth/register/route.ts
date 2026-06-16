import { NextRequest, NextResponse } from "next/server"
import { createUser } from "@/lib/db"
import { SESSION_COOKIE, SESSION_MAX_AGE, encodeSession } from "@/lib/auth"

export async function POST(request: NextRequest) {
  const body = await request.json()
  const login = String(body.login ?? "").trim()
  const code = String(body.code ?? "")
  const role = body.role === "admin" ? "admin" : "user"
  if (!login || !code) {
    return NextResponse.json({ error: "Login va kod majburiy" }, { status: 400 })
  }
  if (login.length < 3) {
    return NextResponse.json({ error: "Login kamida 3 ta belgi bo'lsin" }, { status: 400 })
  }
  if (code.length < 4) {
    return NextResponse.json({ error: "Kod kamida 4 ta belgi bo'lsin" }, { status: 400 })
  }
  const user = await createUser({ login, code, role })
  if (!user) {
    return NextResponse.json({ error: "Bu login allaqachon band" }, { status: 409 })
  }
  const res = NextResponse.json({ user: { login: user.login, role: user.role } }, { status: 201 })
  res.cookies.set(SESSION_COOKIE, encodeSession({ login: user.login, role: user.role }), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  })
  return res
}
