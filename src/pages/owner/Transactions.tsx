import type { RootState } from "@/app/store";
import DataTable from "@/components/common/DataTable";
import DropDown from "@/components/common/DropDown";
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
import { useSelector } from "react-redux";

export default function TransactionsView() {
  const [loading, setLoading] = useState(false)
  const [selectedBuilding, setSelectedBuilding] = useState<string>("All")
  const [allTransactions, setAllTransactions] = useState<TransactionsDetails[]>([])

  const buildingNamesList = useSelector(
    (state: RootState) => state.buildings
  )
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
        <div className="flex justify-end">
          <DropDown
            placeholder="Select Building"
            options={[
              { label: "All", value: "All" },
              ...buildingNamesList.data.map((n) => ({
                label: n,
                value: n,
              })),
            ]}
            value={selectedBuilding}
            onChange={(value, option) => setSelectedBuilding(String(value))}
            className="w-full max-w-58"
          />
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
