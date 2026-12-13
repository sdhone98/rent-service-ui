import type { User } from "@/types/auth"

const A = "access_token", R = "refresh_token", U = "user"
const clean = (v: string | null) => (v && v !== "undefined" && v !== "null" ? v : null)

export const tokenStorage = {
  getAccess: () => clean(localStorage.getItem(A)),
  getRefresh: () => clean(localStorage.getItem(R)),
  setAccess: (t: string) => localStorage.setItem(A, t),
  setTokens: (access: string, refresh: string) => {
    localStorage.setItem(A, access)
    localStorage.setItem(R, refresh)
  },
  getUser: (): User | null => {
    try {
      const raw = localStorage.getItem(U)
      return raw ? (JSON.parse(raw) as User) : null
    } catch {
      return null
    }
  },
  setUser: (u: User) => localStorage.setItem(U, JSON.stringify(u)),
  clear: () => {
    localStorage.removeItem(A)
    localStorage.removeItem(R)
    localStorage.removeItem(U)
  },
}