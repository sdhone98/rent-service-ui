import type { Column } from "@/components/common/DataTable"
import { Separator } from "@/components/ui/separator"
import type { TenantAllDetails } from "@/types/tenant"

const formatDate = (iso: string) =>
    new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(iso))

const dash = <span className="text-muted-foreground">—</span>

export const tenantColumns: Column<TenantAllDetails>[] = [
    {
        header: "Name",
        searchText: (t) => `${t.name} ${t.username}`,
        cell: (t) => (
            <div>
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.username}</div>
            </div>
        ),
    },
    {
        header: "Contact | Alt No",
        searchText: (t) => `${t.contact?.email ?? ""} ${t.contact?.phn_no ?? ""}`,
        cell: (t) =>
            t.contact ? (
                <div className="text-sm">
                    <div>{t.contact.phn_no}</div>
                    <div>{t.contact.alt_phn_no}</div>
                </div>
            ) : dash,
    },
    {
        header: "Whatsapp | Email",
        searchText: (t) => `${t.contact?.email ?? ""} ${t.contact?.phn_no ?? ""}`,
        cell: (t) =>
            t.contact ? (
                <div className="text-sm">
                    <div>{t.contact.wa_no}</div>
                    <div>{t.contact.email}</div>
                </div>
            ) : dash,
    },
    {
        header: "Address",
        searchText: (t) => `${t.address?.old_add ?? ""}`,
        className: "min-w-56",
        cell: (t) =>
            t.address ? (
                <div className="text-sm">
                    <div>{t.address.old_add}</div>
                </div>
            ) : dash,
    },
    {
        header: "ST | CT",
        searchText: (t) => `${t.address?.ct ?? ""} ${t.address?.st ?? ""}`,
        className: "min-w-56",
        cell: (t) =>
            t.address ? (
                <div className="text-sm">

                    {t.address.st}, {t.address.ct}
                </div>
            ) : dash,
    },
    {
        header: "PN",
        searchText: (t) => `${t.address?.pn_code ?? ""}`,
        className: "min-w-56",
        cell: (t) =>
            t.address?.pn_code ? (
                <div className="text-sm">
                    {t.address?.pn_code}
                </div>
            ) : dash,
    },
    {
        header: "Added on",
        cell: (t) => formatDate(t.ts),
    },
]