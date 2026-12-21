import DataTable from "@/components/common/DataTable"
import Page from "@/components/common/Page"
import { transactionByRoomColumns } from "@/features/transactions/transactionByRoomColumns"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { TransactionsDetails } from "@/types/tenant"
import { Info, Loader2 } from "lucide-react"
import { useEffect, useState } from "react"

export default function Payments() {

    const [loading, setLoading] = useState(false)
    const [allTransactions, setAllTransactions] = useState<TransactionsDetails[]>([])

    const details = allTransactions[0]?.id

    useEffect(() => {

        let cancelled = false

        async function loadTransactions() {
            try {
                setLoading(true)
                const res = await api.get<TransactionsDetails[]>(
                    `/worker/room-master/room-allotments/0/transaction/`,
                    { showLoader: false }
                )
                if (!cancelled) setAllTransactions(res.data)
            } catch (err) {
                if (!cancelled) {
                    setAllTransactions([])
                    notifyApiError(err, "Could not load transactions")
                }
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        loadTransactions()
        return () => { cancelled = true }
    }, [])

    return (
        <Page title="Payments">
            <div className="flex min-w-0 flex-col gap-3">

                {loading && (
                    <div role="status" className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                        <Loader2 className="h-5 w-5 shrink-0 animate-spin" />
                        Loading transactions for this room. This may take a moment.
                    </div>
                )}

                {!loading && !details && (
                    <div className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                        <Info className="h-5 w-5 shrink-0" />
                        {"No Tenant details to show yet."}
                    </div>
                )}

            </div>
            {details && <DataTable
                columns={transactionByRoomColumns}
                data={allTransactions}
                rowKey={(t) => t.id}
                pageSize={12}
                loading={loading}
                searchPlaceholder="Search by name, Room No, Building..."
                emptyMessage='No transactions yet. Click "Add Transaction" to create one.'
            />}


        </Page>
    )
}