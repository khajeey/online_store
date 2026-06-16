import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const SESSION_COOKIE = "dokon_session"

function roleFromCookie(value: string | undefined): string | null {
  if (!value) return null
  try {
    const parsed = JSON.parse(atob(value))
    return typeof parsed?.role === "string" ? parsed.role : null
  } catch {
    return null
  }
}

export function proxy(request: NextRequest) {
  const role = roleFromCookie(request.cookies.get(SESSION_COOKIE)?.value)
  if (role !== "admin") {
    const url = request.nextUrl.clone()
    url.pathname = "/login"
    url.searchParams.set("next", request.nextUrl.pathname)
    return NextResponse.redirect(url)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
}
