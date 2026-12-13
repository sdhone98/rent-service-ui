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
  // ✅ Unwrap { status, message, data, errors } → res.data is now the inner data
  (res) => {
    const body = res.data
    if (body && typeof body === "object" && "status" in body && "data" in body) {
      res.data = body.data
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

// Pulls your backend's error message out of a failed request
export function getErrorMessage(err: unknown, fallback = "Something went wrong"): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) return "Cannot reach the server"
    return err.response.data?.message ?? fallback
  }
  return fallback
}