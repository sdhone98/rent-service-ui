import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios"
import { tokenStorage } from "@/lib/tokenStorage"

const baseURL = import.meta.env.VITE_API_URL
export const api = axios.create({ baseURL })

// Attach the token (not on login / refresh calls)
api.interceptors.request.use((config) => {
  const isAuthCall =
    config.url?.includes("/auth/login") || config.url?.includes("/auth/token/refresh")
  const token = tokenStorage.getAccess()
  if (token && !isAuthCall) config.headers.Authorization = `Bearer ${token}`
  return config
})

let refreshPromise: Promise<string> | null = null

api.interceptors.response.use(
  (res) => {
    const body = res.data
    if (body && typeof body === "object" && "status" in body && "data" in body) {
      res.data = body.data
      res.message = body.message
    }
    return res
  },

  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean }
    const isAuthCall = original?.url?.includes("/auth/")

    if (error.response?.status === 401 && !original._retry && !isAuthCall) {
      original._retry = true
      try {
        refreshPromise ??= axios
          .post(`${baseURL}/auth/token/refresh/`, { refresh: tokenStorage.getRefresh() })
          .then((r) => {
            // raw axios, so the interceptor doesn't run: unwrap manually
            const d = r.data?.data ?? r.data
            if (d.refresh) tokenStorage.setTokens(d.access, d.refresh)
            else tokenStorage.setAccess(d.access)
            return d.access as string
          })
          .finally(() => { refreshPromise = null })

        const access = await refreshPromise
        original.headers.Authorization = `Bearer ${access}`
        return api(original)
      } catch {
        tokenStorage.clear()
        window.location.replace("/")
      }
    }
    return Promise.reject(error)
  }
)

export function getErrorMessage(err: unknown, fallback = "Something went wrong"): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) return "Cannot reach the server"
    const body = err.response.data
    return body?.message ?? body?.detail ?? fallback
  }
  return fallback
}

// Turns the backend "errors" field into a list of readable lines
export function getErrorDetails(err: unknown): string[] {
  if (!axios.isAxiosError(err)) return []
  const errors = err.response?.data?.errors
  if (!errors) return []
  if (Array.isArray(errors)) return errors.map(String)
  if (typeof errors === "object") {
    return Object.entries(errors).map(
      ([field, msg]) => `${field}: ${Array.isArray(msg) ? msg.join(", ") : String(msg)}`
    )
  }
  return [String(errors)]
}