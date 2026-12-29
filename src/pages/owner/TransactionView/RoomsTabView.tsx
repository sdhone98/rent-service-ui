import DataTable from "@/components/common/DataTable"
import { transactionByRoomColumns } from "@/features/transactions/transactionByRoomColumns"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { TransactionsDetails } from "@/types/tenant"
import { Building2, Info, Loader2 } from "lucide-react"
import { useEffect, useState } from "react"


interface Props {
    allotmentId: number | null
}

export default function RoomsTabView({
    allotmentId
}: Props) {
    const [allTransactions, setAllTransactions] = useState<TransactionsDetails[]>([])
    // The allotment whose request has finished (success or error)
    const [loadedId, setLoadedId] = useState<number | null>(null)

    // True from the very first render until this allotment's data arrives
    const loading = allotmentId != null && loadedId !== allotmentId

    // Load transactions whenever the selected room changes
    useEffect(() => {
        if (allotmentId == null) {
            setAllTransactions([])
            setLoadedId(null)
            return
        }

        let cancelled = false
        setLoadedId(null)

        async function loadTransactions() {
            try {
                const res = await api.get<TransactionsDetails[]>(
                    `/worker/room-master/room-allotments/${allotmentId}/transaction/`,
                    { showLoader: false }
                )
                if (!cancelled) setAllTransactions(res.data)
            } catch (err) {
                if (!cancelled) {
                    setAllTransactions([])
                    notifyApiError(err, "Could not load transactions")
                }
            } finally {
                if (!cancelled) setLoadedId(allotmentId)
            }
        }

        loadTransactions()
        return () => { cancelled = true }
    }, [allotmentId])

    // Hide the previous room's rows while the new room is loading
    const transactions = loading ? [] : allTransactions
    const details = transactions[0]?.room_details

    return (
        <div className="space-y-4">

            {loading && (
                <div role="status" className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    <Loader2 className="h-5 w-5 shrink-0 animate-spin" />
                    Loading transactions for this room. This may take a moment.
                </div>
            )}

            {!loading && !details && (
                <div className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    <Info className="h-5 w-5 shrink-0" />
                    {allotmentId == null
                        ? "Select a room to see its transactions."
                        : "No transaction details to show for this room yet."}
                </div>
            )}

            {details && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-4">
                    <div className="flex min-w-0 items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary"
                        >
                            {details.person_details.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                            <h2 className="truncate text-lg font-semibold leading-tight">
                                {details.person_details.name}
                            </h2>
                            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                <Building2 className="h-4 w-4 shrink-0" />
                                {details.room_details.build_name}
                            </p>
                        </div>
                    </div>

                    <div className="rounded-md bg-muted px-3 py-1.5 text-sm">
                        Room <span className="font-semibold">{details.room_details.room_no}</span>
                    </div>
                </div>
            )}

            <DataTable
                columns={transactionByRoomColumns}
                data={transactions}
                rowKey={(t) => t.id}
                pageSize={12}
                loading={loading}
                searchPlaceholder="Search by name, Room No, Building..."
                emptyMessage='No transactions yet. Click "Add Transaction" to create one.'
            />

        </div>
    )
}