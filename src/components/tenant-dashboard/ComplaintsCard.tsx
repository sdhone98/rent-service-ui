import { useNavigate } from "react-router-dom"
import StatusBadge from "@/components/common/StatusBadge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/format"
import type { TenantDashboardData } from "@/types/tenant"


export default function ComplaintsCard({ complaints }: { complaints: TenantDashboardData["complainants"] }) {
  const navigate = useNavigate()
  

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>My complaints</CardTitle>
          <Button variant="outline" size="sm" onClick={() => navigate("/tenant/complainants/add")}>Raise new</Button>
        </div>
      </CardHeader>
      <CardContent>
        {complaints.length === 0 ? (
          <p className="text-sm text-muted-foreground">You have no complaints.</p>
        ) : (
          <ul>
            {complaints.map((c) => {
              return (
                <li key={c.id} className="flex items-center justify-between gap-3 border-b py-3 last:border-0">
                  <div>
                    <p className="text-sm font-medium">{c.desc}</p>
                    <p className="text-xs text-muted-foreground">Raised {formatDate(c.ts)}</p>
                  </div>
                  <StatusBadge tone={c.is_active ? "warning" : "success"}>{c.is_active ? "Un-Resolved" : "Resolved"}</StatusBadge>
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}