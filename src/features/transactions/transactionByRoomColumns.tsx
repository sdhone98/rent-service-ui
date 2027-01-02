import type { Column } from "@/components/common/DataTable";
import StatusBadge from "@/components/common/StatusBadge";
import type { TransactionsDetails } from "@/types/tenant";
import { Check, X } from "lucide-react";

const formatDate = (iso: string) =>
    new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(iso))

const dash = <span className="text-muted-foreground">—</span>

export const transactionByRoomColumns: Column<TransactionsDetails>[] = [
    {
        header: "Payment Date",
        cell: (t) => formatDate(t.ts),
    },
    {
        header: "Amount",
        searchText: (t) => `${t.amount}`,
        cell: (t) => (
            t.amount ? (
                <div className="font-medium">{t.amount}</div>
            ) : dash
        ),
    },

    {
        header: "Payment Mode",
        searchText: (t) => `${t.payment_mode}`,
        cell: (t) => (
            t.payment_mode ? (
                <div className="font-medium">{t.payment_mode}
                </div>
            ) : dash
        ),
    },
    {
        header: "Rent Payment",
        searchText: (t) => `${t.is_rent}`,
        cell: (t) => (
            <StatusBadge tone={t.is_rent ? "success" : "warning"}>{t.is_rent ? <Check /> : <X />}</StatusBadge>
        ),
    },
    {
        header: "Comment",
        searchText: (t) => `${t.comment}`,
        className: "min-w-40 max-w-48",
        cell: (t) => (
            t.comment ? (
                <div
                    className="font-medium truncate max-w-48"
                    title={t.comment}
                >
                    {t.comment}
                </div>
            ) : dash
        ),
    }
]