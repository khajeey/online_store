import { cookies } from "next/headers"
import { Role } from "./types"

export const SESSION_COOKIE = "dokon_session"
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7

export interface Session {
  login: string
  role: Role
}

export function encodeSession(session: Session): string {
  return Buffer.from(JSON.stringify(session)).toString("base64")
}

export function decodeSession(value: string | undefined | null): Session | null {
  if (!value) return null
  try {
    const parsed = JSON.parse(Buffer.from(value, "base64").toString("utf-8"))
    if (parsed && typeof parsed.login === "string" && (parsed.role === "admin" || parsed.role === "user")) {
      return parsed as Session
    }
    return null
  } catch {
    return null
  }
}

export async function getSession(): Promise<Session | null> {
  const store = await cookies()
  return decodeSession(store.get(SESSION_COOKIE)?.value)
}
