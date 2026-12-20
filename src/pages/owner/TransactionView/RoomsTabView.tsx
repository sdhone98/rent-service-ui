import type { RootState } from "@/app/store"
import DataTable from "@/components/common/DataTable"
import DropDown, { type Option } from "@/components/common/DropDown"
import { transactionByRoomColumns } from "@/features/transactions/transactionByRoomColumns"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { AllotmentMasterDetails, TransactionsDetails } from "@/types/tenant"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"

export default function RoomsTabView() {
    const [loading, setLoading] = useState(false)
    const [selectedBuilding, setSelectedBuilding] = useState<string>("All")
    const [allotmentId, setAllotmentId] = useState<number | null>(null)
    const [allotments, setAllotments] = useState<AllotmentMasterDetails[]>([])
    const [allTransactions, setAllTransactions] = useState<TransactionsDetails[]>([])

    const { buildingNames } = useSelector(
        (state: RootState) => state.masterData.data
    )

    const buildingNameOptions: Option[] = buildingNames.map((name) => ({
        label: name,
        value: name,
    }))

    const allotmentOptions: Option[] = allotments.map((i) => ({
        label: `${i.room_details.build_name} - ${i.room_details.room_no}`,
        value: i.id,
    }))

    // Load rooms whenever the building changes
    useEffect(() => {
        let cancelled = false

        async function loadAllotments() {
            try {
                const res = await api.get<AllotmentMasterDetails[]>(
                    `/worker/room-allotments/`,
                    {
                        params: { only_occupied: true, build_name: selectedBuilding },
                        showLoader: false,
                    }
                )
                if (!cancelled) setAllotments(res.data)
            } catch (err) {
                if (!cancelled) notifyApiError(err, "Could not load rooms")
            }
        }

        loadAllotments()
        return () => { cancelled = true }
    }, [selectedBuilding])

    // Load transactions whenever the selected room changes
    useEffect(() => {
        if (allotmentId == null) {
            setAllTransactions([])
            return
        }

        let cancelled = false

        async function loadTransactions() {
            try {
                setLoading(true)
                const res = await api.get<TransactionsDetails[]>(
                    `/worker/room-master/room-allotments/${allotmentId}/transaction/`,
                    { showLoader: false }
                )
                if (!cancelled) setAllTransactions(res.data)
            } catch (err) {
                if (!cancelled) notifyApiError(err, "Could not load transactions")
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        loadTransactions()
        return () => { cancelled = true }
    }, [allotmentId])

    return (
        <div className="flex-col space-y-2">
            <div className="flex gap-2">
                <DropDown
                    placeholder="Select Building"
                    options={buildingNameOptions}
                    value={selectedBuilding}
                    onChange={(value) => {
                        setSelectedBuilding(String(value))
                        setAllotmentId(null) // room may not belong to new building
                    }}
                    className="max-w-48"
                />
                <DropDown
                    placeholder="Select Room"
                    options={allotmentOptions}
                    value={allotmentId ?? undefined}
                    onChange={(value) => setAllotmentId(Number(value))}
                    className="max-w-60"
                />
            </div>

            <DataTable
                columns={transactionByRoomColumns}
                data={allTransactions}
                rowKey={(t) => t.id}
                pageSize={12}
                loading={loading}
                searchPlaceholder="Search by name, Room No, Building..."
                emptyMessage='No transactions yet. Click "Add Transaction" to create one.'
            />
        </div>
    )
}