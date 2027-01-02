import { useEffect, useState } from "react"
import { HomeIcon } from "lucide-react"
import { useAppSelector } from "@/app/hooks"
import Page from "@/components/common/Page"
import RentCard from "@/components/tenant-dashboard/RentCard"
import RoomCard from "@/components/tenant-dashboard/RoomCard"
import PaymentsCard from "@/components/tenant-dashboard/PaymentsCard"
import ComplaintsCard from "@/components/tenant-dashboard/ComplaintsCard"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useTenantDashboard } from "@/features/tenants/tenantDashboard/useTenantDashboard"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { AllotmentMasterDetails } from "@/types/tenant"

export default function TenantDashboard() {
  const user = useAppSelector((s) => s.auth.user)

  const [allotments, setAllotments] = useState<AllotmentMasterDetails[]>([])
  const [allotmentsLoading, setAllotmentsLoading] = useState(true)
  const [allotmentId, setAllotmentId] = useState<number | null>(null)

  // Hook at the top level, driven by the selected room
  const { data, loading, error, reload } = useTenantDashboard(allotmentId)

  const firstName = (user?.name ?? user?.username ?? "").split(" ")[0]
  const grid = "grid gap-6 lg:grid-cols-[1.3fr_1fr]"

  // Load the tenant's allotments once
  useEffect(() => {
    let cancelled = false

    api
      .get<AllotmentMasterDetails[]>("/worker/room-allotments/", { showLoader: false })
      .then((res) => {
        if (cancelled) return
        setAllotments(res.data)
        if (res.data.length > 0) setAllotmentId(res.data[0].id)
      })
      .catch((err) => {
        if (!cancelled) notifyApiError(err, "Could not load allotment data")
      })
      .finally(() => {
        if (!cancelled) setAllotmentsLoading(false)
      })

    return () => { cancelled = true }
  }, [])

  return (
    <Page
      title={`Welcome, ${firstName}`}
    >
      {/* 1) Loading the room list */}
      {allotmentsLoading && <Skeleton className="h-72" />}

      {/* 2) No rooms */}
      {!allotmentsLoading && allotments.length === 0 && (
        <Card>
          <CardContent className="py-6 text-sm text-muted-foreground">
            No room has been allotted to you yet. Please contact your owner.
          </CardContent>
        </Card>
      )}

      {/* 3) Rooms exist */}
      {!allotmentsLoading && allotments.length > 0 && (
        <div className="space-y-6">
          {/* Room picker: scrolls sideways on small screens */}
          {allotments.length > 1 && (
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {allotments.map((a) => (
                <Button
                  key={a.id}
                  size="sm"
                  className="shrink-0 whitespace-nowrap"
                  variant={allotmentId === a.id ? "secondary" : "outline"}
                  onClick={() => setAllotmentId(a.id)}
                >
                  <HomeIcon />
                  {a.room_details.build_name} - {a.room_details.room_no}
                </Button>
              ))}
            </div>
          )}

          {loading && (
            <div className="space-y-6">
              <div className={grid}><Skeleton className="h-72" /><Skeleton className="h-72" /></div>
              <div className={grid}><Skeleton className="h-64" /><Skeleton className="h-64" /></div>
            </div>
          )}

          {!loading && error && (
            <Card>
              <CardContent className="flex items-center justify-between gap-4 py-6">
                <p className="text-sm text-destructive">{error}</p>
                <Button variant="outline" onClick={reload}>Retry</Button>
              </CardContent>
            </Card>
          )}

          {!loading && data && (
            <div className="space-y-6">
              <div className={grid}>
                <RentCard rent={data.rent} />
                <RoomCard room={data.allotment} />
              </div>
              <div className={grid}>
                <PaymentsCard payments={data.payments} />
                <ComplaintsCard complaints={data.complainants} />
              </div>
            </div>
          )}
        </div>
      )}
    </Page>
  )
}