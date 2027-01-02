import { useNavigate } from "react-router-dom"
import StatusBadge from "@/components/common/StatusBadge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency, formatDate } from "@/lib/format"
import type { TenantDashboardData } from "@/types/tenant"

export default function PaymentsCard({ payments }: { payments: TenantDashboardData["payments"] }) {
  const navigate = useNavigate()

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent payments</CardTitle>
          <Button variant="outline" size="sm" onClick={() => navigate("/tenant/payments")}>View all</Button>
        </div>
      </CardHeader>
      <CardContent>
        {payments.length === 0 ? (
          <p className="text-sm text-muted-foreground">No payments yet.</p>
        ) : (
          <ul>
            {payments.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 border-b py-3 last:border-0">
                <div>
                  <p className="text-sm font-medium">{p.payment_mode} · {formatDate(p.payment_ts)}</p>
                  <p className="text-xs text-muted-foreground">{p.comment}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-sm font-semibold">{formatCurrency(p.amount)}</span>
                  <StatusBadge tone="success">Paid</StatusBadge>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}