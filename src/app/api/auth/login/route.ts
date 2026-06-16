import { NextRequest, NextResponse } from "next/server"
import { findUser } from "@/lib/db"
import { SESSION_COOKIE, SESSION_MAX_AGE, encodeSession } from "@/lib/auth"

export async function POST(request: NextRequest) {
  const body = await request.json()
  const login = String(body.login ?? "").trim()
  const code = String(body.code ?? "")
  if (!login || !code) {
    return NextResponse.json({ error: "Login va kod majburiy" }, { status: 400 })
  }
  const user = await findUser(login)
  if (!user || user.code !== code) {
    return NextResponse.json({ error: "Login yoki kod noto'g'ri" }, { status: 401 })
  }
  const res = NextResponse.json({ user: { login: user.login, role: user.role } })
  res.cookies.set(SESSION_COOKIE, encodeSession({ login: user.login, role: user.role }), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  })
  return res
}
