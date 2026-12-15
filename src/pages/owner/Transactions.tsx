import DataTable from "@/components/common/DataTable";
import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { transactionsColumns } from "@/features/transactions/transactionsColumns";
import { api } from "@/lib/api";
import { notifyApiError } from "@/lib/notify";
import type { TransactionsDetails } from "@/types/tenant";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

export default function TransactionsView() {
  const [loading, setLoading] = useState(false)
  const [unAllocatedRooms, setUnAllocatedRooms] = useState<boolean>(false)
  const [selectedBuilding, setSelectedBuilding] = useState<string>("All")
  const [allTransactions, setAllTransactions] = useState<TransactionsDetails[]>([])

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        setLoading(true)
        const res = await api.get<TransactionsDetails[]>("/worker/transactions/", {
          params: {
            ...(selectedBuilding !== "All" && {
              build_name: selectedBuilding.toUpperCase()
            })
          },
          showLoader: false
        })
        if (!cancelled) setAllTransactions(res.data)
      } catch (err) {
        if (!cancelled) notifyApiError(err, "Could not load tenants")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [selectedBuilding])
  return (
    <Page title="Transactions View" actions={
      <Button onClick={() => console.log("add")}>
        <Plus />
        Create
      </Button>
    }>
      <div>
        <div className="flex p-2 justify-end">
          <NativeSelect
            id="building"
            value={selectedBuilding}
            onChange={(e) => setSelectedBuilding(e.target.value)}
            className="flex selfh-9 rounded-md border-input bg-transparent text-sm"
          >
            <NativeSelectOption value="">Select Building</NativeSelectOption>
            <NativeSelectOption value="All">All</NativeSelectOption>
            <NativeSelectOption value="Abhishek Apartment">Abhishek Apartment</NativeSelectOption>
            <NativeSelectOption value="Vaman Nivas">Vaman Nivas</NativeSelectOption>
          </NativeSelect>
        </div>

        <DataTable
          columns={transactionsColumns}
          data={allTransactions}
          rowKey={(t) => t.id}
          loading={loading}
          searchPlaceholder="Search by name, Room No, Building..."
          emptyMessage="No Transactions yet. Click “Add Transaction to create one."
        />
      </div>
    </Page>
  )
}
