import type { Column } from "@/components/common/DataTable";
import type { TransactionsDetails } from "@/types/tenant";

const formatDate = (iso: string) =>
    new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(iso))

const dash = <span className="text-muted-foreground">—</span>

export const transactionsColumns: Column<TransactionsDetails>[] = [

    {
        header: "Room | Building",
        searchText: (t) => `${t.room_details.room_details.room_no} ${t.room_details.room_details.build_name}`,
        cell: (t) => (
            t.room_details.room_details.room_no || t.room_details.room_details.build_name ? (
                <div>
                    <div className="font-medium">{t.room_details.room_details.room_no} - {t.room_details.room_details.build_name}</div>
                </div>
            ) : dash
        ),
    },
    {
        header: "Tenant",
        searchText: (t) => `${t.room_details.person_details.name}`,
        cell: (t) => (
            t.room_details.person_details.name ? (
                <div className="font-medium">{t.room_details.person_details.name}</div>
            ) : dash
        ),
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
        header: "Payment Date",
        cell: (t) => formatDate(t.ts),
    },
    {
        header: "Payment Mode",
        searchText: (t) => `${t.payment_mode}`,
        cell: (t) => (
            t.payment_mode ? (
                <div className="font-medium">{t.payment_mode}</div>
            ) : dash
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
