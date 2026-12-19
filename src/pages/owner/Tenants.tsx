import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import DataTable from "@/components/common/DataTable";
import type { TenantAllDetails } from "@/types/tenant";
import { api } from "@/lib/api";
import { notifyApiError } from "@/lib/notify";
import { tenantColumns } from "@/features/tenants/tenantColumns";

export default function TenantsView() {

  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [allTenantsDetails, setAllTenantsDetails] = useState<TenantAllDetails[]>([])
  const [includeInActiveTenants, setIncludeInActiveTenants] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        setLoading(true)
        // showLoader:false → the table's own skeleton is the loading state
        const res = await api.get<TenantAllDetails[]>("/worker/users/", {
          params: { is_active: includeInActiveTenants },
          showLoader: false
        })
        if (!cancelled) setAllTenantsDetails(res.data)
      } catch (err) {
        if (!cancelled) notifyApiError(err, "Could not load tenants")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [includeInActiveTenants])

  return (
    <Page title="Tenants View" actions={
      <Button onClick={
        () => navigate("/owner/tenants/add", { replace: true })
      }>
        <Plus />
        Add Tenant
      </Button>
    }>
      <div className="flex-col h-64 items-center justify-center rounded-lg text-muted-foreground">
        <div className="flex h-9 items-center justify-self-end gap-2">
          <div className="flex items-center justify-between rounded-full border gap-2 h-9 py-2 px-3">
            <Switch id="airplane-mode"
              size="sm"
              checked={includeInActiveTenants}
              onCheckedChange={setIncludeInActiveTenants} />
            <Label htmlFor="airplane-mode">Include In-Active Tenants</Label>
          </div>
        </div>
        <DataTable
          columns={tenantColumns}
          data={allTenantsDetails}
          rowKey={(t) => t.id}
          pageSize={8}
          loading={loading}
          searchPlaceholder="Search by name, phone, email, address..."
          emptyMessage="No tenants yet. Click “Add Tenant” to create one."
          onRowClick={(t) => navigate(`/owner/tenants/${t.id}`)}

        />
      </div>
    </Page >
  )
}