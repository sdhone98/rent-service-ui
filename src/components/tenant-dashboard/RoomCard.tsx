import InfoRow from "@/components/common/InfoRow"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency, formatDate } from "@/lib/format"
import type { TenantDashboardData } from "@/types/tenant"

export default function RoomCard({ room }: { room: TenantDashboardData["allotment"]}) {
  if (!room ) {
    return (
      <Card>
        <CardHeader><CardTitle>My room</CardTitle></CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          No room has been allotted to you yet.
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader><CardTitle>My room</CardTitle></CardHeader>
      <CardContent>
        <dl>
          <InfoRow label="Room" value={`${room.room_details.room_no} · ${room.room_details.build_name}, ${room.room_details.flr_no}`} />
          <InfoRow label="Layout" value={room.room_details.layout} />
          <InfoRow label="Lease started" value={formatDate(room.start_date)} />
          <InfoRow label="Lease Ending" value={formatDate(room.end_date)} />
          <InfoRow label="Deposit paid" value={formatCurrency(Number(room.rental_detail?.deposit))} />
        </dl>
      </CardContent>
    </Card>
  )
}