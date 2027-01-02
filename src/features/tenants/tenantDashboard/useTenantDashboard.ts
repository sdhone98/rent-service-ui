import { useEffect, useState } from "react"
import { getErrorMessage } from "@/lib/api"
import type { TenantDashboardData } from "@/types/tenant";
import { getTenanatDashboardData } from "../tenantApi";

export function useTenantDashboard(allotmentId: number | null) {
  // Remember which room the data belongs to, so switching rooms never shows the old room's data
  const [result, setResult] = useState<{ id: number; data: TenantDashboardData } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (allotmentId === null) return

    let cancelled = false
    setError(null)

    getTenanatDashboardData(allotmentId)
      .then((res) => {
        if (!cancelled) setResult({ id: allotmentId, data: res.data })
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err, "Could not load your dashboard"))
        }
      })

    return () => { cancelled = true }
  }, [allotmentId, reloadKey])

  const data = result && result.id === allotmentId ? result.data : null
  const loading = allotmentId !== null && data === null && error === null

  return { data, loading, error, reload: () => setReloadKey((k) => k + 1) }
}