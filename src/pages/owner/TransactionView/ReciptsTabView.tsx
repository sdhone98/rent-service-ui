import DataTable from "@/components/common/DataTable"
import { transactionsColumns } from "@/features/transactions/transactionsColumns"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { TransactionsDetails } from "@/types/tenant"
import { useEffect, useState } from "react"

interface Props {
    selectedBuilding: string
}

export default function ReceiptsTabView({ selectedBuilding }: Props) {
    const [loading, setLoading] = useState(false)
    const [allTransactions, setAllTransactions] = useState<TransactionsDetails[]>([])

    useEffect(() => {
        let cancelled = false

        async function load() {
            try {
                setLoading(true)
                const res = await api.get<TransactionsDetails[]>("/worker/transactions/", {
                    params: {
                        ...(selectedBuilding !== "All" && {
                            build_name: selectedBuilding.toUpperCase(),
                        }),
                    },
                    showLoader: false,
                })
                if (!cancelled) setAllTransactions(res.data)
            } catch (err) {
                if (!cancelled) notifyApiError(err, "Could not load transactions")
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        load()
        return () => { cancelled = true }
    }, [selectedBuilding])

    return (
        <DataTable
            columns={transactionsColumns}
            data={allTransactions}
            rowKey={(t) => t.id}
            loading={loading}
            searchPlaceholder="Search by name, Room No, Building..."
            emptyMessage="No transactions found."
        />
    )
}