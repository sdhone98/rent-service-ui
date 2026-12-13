import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function TenantsView() {
  return (
    <Page title="Tenants View" actions={
      <Button onClick={() => console.log("add")}>
        <Plus />
        Add Tenant
      </Button>


    }>
      <div className="flex h-64 items-center justify-center rounded-lg border border-dashed text-muted-foreground">
        Content goes here
      </div>
    </Page>
  )
}