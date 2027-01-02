import { differenceInCalendarDays, parseISO } from "date-fns"
import InfoRow from "@/components/common/InfoRow"
import StatusBadge, { type Tone } from "@/components/common/StatusBadge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency, formatDate } from "@/lib/format"
import type { TenantDashboardData } from "@/types/tenant"

type Rent = NonNullable<TenantDashboardData["rent"]>

function statusOf(rent: Rent): { label: string; tone: Tone } {
  if (rent.status === "PAID") return { label: "Paid", tone: "success" }
  const days = differenceInCalendarDays(parseISO(rent.due_date), new Date())
  if (days < 0) return { label: `Overdue by ${-days} day${days === -1 ? "" : "s"}`, tone: "danger" }
  if (days === 0) return { label: "Due today", tone: "warning" }
  return { label: `Due in ${days} day${days === 1 ? "" : "s"}`, tone: "warning" }
}

export default function RentCard({ rent }: { rent: Rent | null }) {

  if (!rent) {
    return (
      <Card>
        <CardHeader><CardTitle>Rent</CardTitle></CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          No rent has been set for you yet. Please contact your owner.
        </CardContent>
      </Card>
    )
  }

  const status = statusOf(rent)
  const paid = rent.status === "PAID"

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <CardTitle>{rent.month_label} rent</CardTitle>
          <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
        </div>
        <p className="text-sm text-muted-foreground">
          {paid ? "Thank you, this month is settled." : `Amount due by ${formatDate(rent.due_date)}`}
        </p>
      </CardHeader>

      <CardContent>
        <p className="text-4xl font-bold">{formatCurrency(rent.total_due)}</p>

        <dl className="mt-4">
          <InfoRow label="Monthly rent" value={formatCurrency(Number(rent.rent))} />
          <InfoRow label="Maintenance" value={formatCurrency(Number(rent.maintenance))} />
          <InfoRow label="Previous balance" value={formatCurrency(rent.previous_balance)} />

        </dl>
      </CardContent>
    </Card>
  )
}