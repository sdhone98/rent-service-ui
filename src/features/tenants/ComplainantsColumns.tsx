import type { Column } from "@/components/common/DataTable";
import type { ComplainantsDetails } from "@/types/tenant";

const formatDate = (iso: string) =>
    new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(iso))

const dash = <span className="text-muted-foreground">—</span>

export const ComplainantsColumns: Column<ComplainantsDetails>[] = [
    {
        header: "Complaint Date",
        cell: (t) => formatDate(t.ts),
    },
    {
        header: "Description/Note",
        searchText: (t) => `${t.desc}`,
        className: "min-w-40 max-w-48",
        cell: (t) => (
            t.desc ? (
                <div
                    className="font-medium truncate max-w-48"
                    title={t.desc}
                >
                    {t.desc}
                </div>
            ) : dash
        ),
    },
    {
        header: "Status",
        searchText: (t) => `${t.is_active}`,
        cell: (t) => (
            t.is_active ? (
                <div className="font-medium">{t.is_active ? "Un-Resolved" : "Resolved"}</div>
            ) : dash
        ),
    },
    {
        header: "Resolve Date",
        cell: (t) => (
            t.resolve_date ? (
                <div className="font-medium">{formatDate(t.resolve_date)}</div>
            ) : dash
        ),
    }
]