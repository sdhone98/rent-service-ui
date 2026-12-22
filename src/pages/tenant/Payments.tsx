import DataTable from "@/components/common/DataTable"
import Page from "@/components/common/Page"
import { Button } from "@/components/ui/button"
import { transactionByRoomColumns } from "@/features/transactions/transactionByRoomColumns"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { AllotmentMasterDetails, TransactionsDetails } from "@/types/tenant"
import { HomeIcon, Info, Loader2 } from "lucide-react"
import { useEffect, useState } from "react"

export default function Payments() {

    const [loading, setLoading] = useState(false)
    const [allotmentId, setAllotmentId] = useState<number | null>(null)
    const [allTransactions, setAllTransactions] = useState<TransactionsDetails[]>([])
    const [allotments, setAllotments] = useState<AllotmentMasterDetails[]>([])

    const details = allTransactions[0]?.id


    // Load Allotments once
    useEffect(() => {
        let cancelled = false

        async function loadAllotments() {
            try {
                const res = await api.get<AllotmentMasterDetails[]>(
                    `/worker/room-allotments/`,
                    { showLoader: false }
                )
                if (!cancelled) {
                    setAllotments(res.data)
                    if (res.data.length > 0) setAllotmentId(res.data[0].id)
                }
            } catch (err) {
                if (!cancelled) {
                    setAllotments([])
                    notifyApiError(err, "Could not load allotment data")
                }
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        loadAllotments()
        return () => { cancelled = true }
    }, [])

    useEffect(() => {

        let cancelled = false

        async function loadTransactions() {
            try {
                if (allotmentId) {
                    setLoading(true)
                    const res = await api.get<TransactionsDetails[]>(
                        `/worker/room-master/room-allotments/${allotmentId}/transaction/`,
                        { showLoader: false }
                    )
                    if (!cancelled) setAllTransactions(res.data)
                }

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
    }, [allotmentId])

    return (
        <Page title="Payments">
            <div className="flex min-w-0 flex-col gap-3">

                {/* Room picker: scrolls sideways on small screens instead of overflowing */}
                {allotments.length > 0 && (
                    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                        {allotments.map((i) => (
                            <Button
                                key={i.id}
                                size="sm"
                                className="shrink-0 whitespace-nowrap"
                                variant={allotmentId === i.id ? "secondary" : "outline"}
                                onClick={() => setAllotmentId(i.id)}
                            >
                                <HomeIcon />
                                {i.room_details.build_name} - {i.room_details.room_no}
                            </Button>
                        ))}
                    </div>
                )}

                {loading && (
                    <div role="status" className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                        <Loader2 className="h-5 w-5 shrink-0 animate-spin" />
                        Loading transactions for this room. This may take a moment.
                    </div>
                )}

                {!loading && !details && (
                    <div className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                        <Info className="h-5 w-5 shrink-0" />
                        {"No Payment details to show yet."}
                    </div>
                )}

                {details && <DataTable
                    columns={transactionByRoomColumns}
                    data={allTransactions}
                    rowKey={(t) => t.id}
                    pageSize={12}
                    loading={loading}
                    searchPlaceholder="Search by name, Room No, Building..."
                    emptyMessage='No transactions yet. Click "Add Transaction" to create one.'
                />}
            </div>
        </Page>
    )
}