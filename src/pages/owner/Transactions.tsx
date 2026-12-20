import type { RootState } from "@/app/store";
import DataTable from "@/components/common/DataTable";
import DropDown, {type Option} from "@/components/common/DropDown";
import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import { transactionsColumns } from "@/features/transactions/transactionsColumns";
import { api } from "@/lib/api";
import { notifyApiError } from "@/lib/notify";
import type { TransactionsDetails } from "@/types/tenant";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function TransactionsView() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [selectedBuilding, setSelectedBuilding] = useState<string>("All")
  const [allTransactions, setAllTransactions] = useState<TransactionsDetails[]>([])

  const {
    buildingNames,
    roomLayouts,
    paymentModes,
    roomStatus,
  } = useSelector((state: RootState) => state.masterData.data)

    const buildingNameOptions: Option[] = buildingNames.map((name) => (
      { label: name, value: name }
    ))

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
      <Button onClick={() => navigate("/owner/transactions/add", { replace: true })}>
        <Plus />
        Create
      </Button>
    }>
      <div className="flex-col h-64 space-y-2">
        <div className="flex justify-end">
          <DropDown
            placeholder="Select Building"
            options={buildingNameOptions}
            value={selectedBuilding}
            onChange={(value) => setSelectedBuilding(String(value))}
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
