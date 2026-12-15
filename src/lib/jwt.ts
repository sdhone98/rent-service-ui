import { jwtDecode } from "jwt-decode"
import type { Role, User } from "@/types/auth"

// Shape of the data inside your Django access token
interface AccessClaims {
  user_id: number | string
  username: string
  email?: string
  full_name?: string
  role: Role
  exp: number
}

export function userFromToken(token: string | null): User | null {
  if (!token) return null

  try {
    const claims = jwtDecode<AccessClaims>(token)

    // Without a role we can't decide which dashboard to show
    if (!claims.role) return null

    return {
      id: Number(claims.user_id),
      username: claims.username,
      role: claims.role,
    }
  } catch {
    return null // malformed or invalid token
  }
}

export function getTokenExpiry(token: string | null): number | null {
  if (!token) return null
  try {
    const payload = token.split(".")[1]
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
    const { exp } = JSON.parse(json)
    return typeof exp === "number" ? exp * 1000 : null   // milliseconds
  } catch {
    return null
  }
}