import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios"
import { tokenStorage } from "@/lib/tokenStorage"

const baseURL = import.meta.env.VITE_API_URL
export const api = axios.create({ baseURL })

export class SessionExpiredError extends Error {
  constructor() {
    super("Session expired")
    this.name = "SessionExpiredError"
  }
}

// Attach the token (not on login / refresh calls)
api.interceptors.request.use((config) => {
  const isAuthCall =
    config.url?.includes("/auth/login") || config.url?.includes("/auth/token/refresh")
  const token = tokenStorage.getAccess()
  if (token && !isAuthCall) config.headers.Authorization = `Bearer ${token}`
  return config
})

let refreshPromise: Promise<string> | null = null


async function requestNewToken(): Promise<string> {
  const refresh = tokenStorage.getRefresh()
  if (!refresh) throw new SessionExpiredError()

  try {
    // raw axios on purpose: skips our interceptors
    const r = await axios.post(`${baseURL}auth/refresh/`, { refresh })
    const d = r.data?.data ?? r.data                 // handles wrapped or plain response
    // Your backend uses access_token; fall back to access for safety
    const access: string | undefined = d?.access_token ?? d?.access
    const newRefresh: string | undefined = d?.refresh_token ?? d?.refresh

    if (!access) throw new Error("Refresh response has no access token")

    if (newRefresh) tokenStorage.setTokens(access, newRefresh)  // only if backend rotates
    else tokenStorage.setAccess(access)
    return access
  } catch (err) {
    const status = axios.isAxiosError(err) ? err.response?.status : undefined
    // Only a real "token invalid / expired" answer ends the session.
    // Network errors and 5xx rethrow and keep the user logged in.
    if (status && [400, 401, 403].includes(status)) throw new SessionExpiredError()
    throw err
  }
}

// Everyone (interceptor + session manager) shares ONE in-flight refresh
export function refreshAccessToken(): Promise<string> {
  refreshPromise ??= requestNewToken().finally(() => { refreshPromise = null })
  return refreshPromise
}

function notifySessionExpired() {
  window.dispatchEvent(new Event("session-expired"))
}

api.interceptors.request.use((config) => {
  const isAuthCall =
    config.url?.includes("/auth/login") || config.url?.includes("/auth/token/refresh")
  const token = tokenStorage.getAccess()
  if (token && !isAuthCall) config.headers.Authorization = `Bearer ${token}`
  return config
})


api.interceptors.response.use(
  (res) => {
    const body = res.data
    if (body && typeof body === "object" && "status" in body && "data" in body) {
      res.message = body.message
      res.data = body.data
    }
    return res
  },

  // Safety net: if a request still hits 401, refresh once and retry it
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean }
    const isAuthCall = original?.url?.includes("/auth/")

    if (error.response?.status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true
      try {
        const access = await refreshAccessToken()
        original.headers.Authorization = `Bearer ${access}`
        return api(original)      // not awaited here, so a failing retry isn't swallowed below
      } catch (refreshErr) {
        if (refreshErr instanceof SessionExpiredError) notifySessionExpired()
        return Promise.reject(error)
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