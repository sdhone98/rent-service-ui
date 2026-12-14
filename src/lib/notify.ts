import axios from "axios"
import { toast } from "sonner"
import { getErrorDetails, getErrorMessage } from "@/lib/api"

export const notify = {
  success: (message: string, description?: string) => toast.success(message, { description }),
  warning: (message: string, description?: string) => toast.warning(message, { description }),
  error: (message: string, description?: string) => toast.error(message, { description }),
  info: (message: string, description?: string) => toast.info(message, { description }),
}

export function notifyApiError(err: unknown, fallback = "Something went wrong") {
  const message = getErrorMessage(err, fallback)
  const details = getErrorDetails(err).join("\n") || undefined
  const status = axios.isAxiosError(err) ? err.response?.status : undefined

  if (status && [400, 409, 422].includes(status)) notify.warning(message, details)
  else notify.error(message, details)
}