import axios from "axios"
import type { AxiosError, InternalAxiosRequestConfig } from "axios"
import { tokenStorage } from "@/lib/tokenStorage"

const baseURL = import.meta.env.VITE_API_URL
export const api = axios.create({ baseURL })

api.interceptors.request.use((config) => {
  const token = tokenStorage.getAccess()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

let refreshPromise: Promise<string> | null = null

api.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean }
    const isAuthCall = original?.url?.includes("/auth/")

    if (error.response?.status === 401 && !original._retry && !isAuthCall) {
      original._retry = true
      try {
        refreshPromise ??= axios
          .post(`${baseURL}/auth/token/refresh/`, { refresh: tokenStorage.getRefresh() })
          .then((r) => {
            if (r.data.refresh) tokenStorage.setTokens(r.data.access, r.data.refresh)
            else tokenStorage.setAccess(r.data.access)
            return r.data.access as string
          })
          .finally(() => { refreshPromise = null })

        const access = await refreshPromise
        original.headers.Authorization = `Bearer ${access}`
        return api(original)
      } catch {
        tokenStorage.clear()
        window.location.replace("/")   // refresh failed → back to home
      }
    }
    return Promise.reject(error)
  }
)