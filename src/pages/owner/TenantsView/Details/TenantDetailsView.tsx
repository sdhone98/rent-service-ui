import { useCallback, useEffect, useState, type ReactNode } from "react"
import axios from "axios"
import { useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Check, KeyRound, Pencil, Trash2, X } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import Page from "@/components/common/Page"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
    AlertDialog, AlertDialogContent, AlertDialogDescription,
    AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { notify, notifyApiError } from "@/lib/notify"
import { invalidateTenants } from "@/features/tenants/tenantsSlice"
import {
    deleteTenant, getTenant, updateAddressDetails, updateContactDetails, updateDocDetails, updateTenantUser,
} from "@/features/tenants/tenantApi"
import type { TenantAllDetails } from "@/types/tenant"
import UserDetailsStep from "@/components/owner/TenantRegistration/UserDetailsStep"
import ContactDetailsStep from "@/components/owner/TenantRegistration/ContactDetailsStep"
import AddressDetailsStep from "@/components/owner/TenantRegistration/AddressDetailsStep"
import DocsDetailsStep from "@/components/owner/TenantRegistration/DocsDetailsStep"
import PasswordResetDetailsStep from "@/components/owner/TenantRegistration/PasswordResetDetailsStep"

// Mobile: round icon-only button. sm and up: icon with label.
const iconAction = "size-10 shrink-0 rounded-full p-0 sm:h-9 sm:w-auto sm:px-4"
const labelClass = "sr-only sm:not-sr-only"

const formatDateTime = (iso?: string) =>
    iso ? new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso)) : "—"

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <Card className="min-w-0">
            <CardHeader className="px-4 sm:px-6"><CardTitle>{title}</CardTitle></CardHeader>
            <CardContent className="px-4 sm:px-6">{children}</CardContent>
        </Card>
    )
}

function Row({ label, value }: { label: string; value?: ReactNode }) {
    return (
        <div className="flex items-start justify-between gap-4 border-b py-2.5 text-sm last:border-0">
            <dt className="shrink-0 text-muted-foreground">{label}</dt>
            <dd className="min-w-0 text-right font-medium [overflow-wrap:anywhere]">{value || "—"}</dd>
        </div>
    )
}

export default function TenantDetailsView() {
    const { id } = useParams()
    const tenantId = Number(id)
    const navigate = useNavigate()
    const dispatch = useAppDispatch()

    // Show the row we already have in Redux instantly, then refresh from the API
    const cached = useAppSelector((s) =>
        [...s.tenants.active.items, ...s.tenants.inactive.items].find((t) => t.id === tenantId)
    )

    const [resettingPassword, setResettingPassword] = useState(false)
    const [tenant, setTenant] = useState<TenantAllDetails | null>(cached ?? null)
    const [editing, setEditing] = useState(false)
    const [confirmOpen, setConfirmOpen] = useState(false)
    const [deleting, setDeleting] = useState(false)

    const load = useCallback(async () => {
        try {
            const res = await getTenant(tenantId)
            setTenant(res.data)
        } catch (err) {
            notifyApiError(err, "Could not load tenant")
            if (axios.isAxiosError(err) && err.response?.status === 404) {
                navigate("/owner/tenants", { replace: true })
            }
        }
    }, [tenantId, navigate])

    useEffect(() => { load() }, [load])

    // Runs an update call, then refreshes this page and marks the list stale
    const save = async (fn: () => Promise<{ message?: string }>, fallback: string) => {
        try {
            const res = await fn()
            notify.success(res.message ?? "Changes saved")
            dispatch(invalidateTenants())
            await load()
        } catch (err) {
            notifyApiError(err, fallback)
        }
    }

    const onDelete = async () => {
        setDeleting(true)
        try {
            const res = await deleteTenant(tenantId)
            notify.success(res.message ?? "Tenant deleted")
            dispatch(invalidateTenants())
            navigate("/owner/tenants", { replace: true })
        } catch (err) {
            notifyApiError(err, "Could not delete tenant")
            setDeleting(false)
        }
    }

    const backButton = (
        <Button variant="outline" className={iconAction} onClick={() => navigate("/owner/tenants")}>
            <ArrowLeft />
            <span className={labelClass}>Back</span>
        </Button>
    )

    // First visit with nothing cached: skeleton while the API responds
    if (!tenant) {
        return (
            <Page title="Tenant details" actions={backButton}>
                <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
                    <Skeleton className="h-56" />
                    <Skeleton className="h-56" />
                    <Skeleton className="h-40 lg:col-span-2" />
                </div>
            </Page>
        )
    }

    const nameParts = tenant.name.trim().split(/\s+/)

    return (
        <Page
            title={tenant.name}
            actions={
                <div className="flex items-center justify-end gap-2">
                    {backButton}
                    <Button
                        variant="outline"
                        className={iconAction}
                        onClick={() => setResettingPassword(!resettingPassword)}
                    >
                        {resettingPassword ? <X /> : <KeyRound />}
                        <span className={labelClass}>{resettingPassword ? "Cancel" : "Password Reset"}</span>
                    </Button>
                    <Button variant="destructive" className={iconAction} onClick={() => setConfirmOpen(true)}>
                        <Trash2 />
                        <span className={labelClass}>Delete</span>
                    </Button>
                    <Button
                        className="h-10 rounded-full px-5 sm:h-9"
                        disabled={resettingPassword}
                        onClick={() => setEditing(!editing)}
                    >
                        {editing ? <Check /> : <Pencil />}
                        {editing ? "Done" : "Edit"}
                    </Button>
                </div>
            }
        >
            {resettingPassword ? (
                <PasswordResetDetailsStep
                    userId={tenantId}
                    onSuccess={() => setResettingPassword(false)}
                />
            ) : (
                <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
                    {/* ── Personal ── */}
                    <Section title="Personal details">
                        {editing ? (
                            <UserDetailsStep
                                defaultValues={{
                                    f_name: nameParts[0] || "",
                                    m_name: nameParts.slice(1, -1).join(" "),
                                    l_name: nameParts.length > 1 ? nameParts.at(-1) || "" : "",
                                    role: tenant.role,
                                }}
                                submitLabel="Save changes"
                                onSubmit={(v) => save(() => updateTenantUser(tenantId, v), "Could not update details")}
                            />
                        ) : (
                            <dl>
                                <Row label="Name" value={tenant.name} />
                                <Row label="Username" value={`@${tenant.username}`} />
                                <Row label="Role" value={<Badge variant="secondary">{tenant.role}</Badge>} />
                                <Row label="Added on" value={formatDateTime(tenant.ts)} />
                            </dl>
                        )}
                    </Section>

                    {/* ── Contact ── */}
                    <Section title="Contact details">
                        {editing ? (
                            <ContactDetailsStep
                                defaultValues={tenant.contact ?? {}}
                                submitLabel="Save changes"
                                onSubmit={(v) => save(() => updateContactDetails(tenantId, v), "Could not update contact details")}
                            />
                        ) : tenant.contact ? (
                            <dl>
                                <Row label="Email" value={tenant.contact.email} />
                                <Row label="Phone" value={tenant.contact.phn_no} />
                                <Row label="Alternate phone" value={tenant.contact.alt_phn_no} />
                                <Row label="WhatsApp" value={tenant.contact.wa_no} />
                            </dl>
                        ) : (
                            <p className="text-sm text-muted-foreground">No contact details added yet.</p>
                        )}
                    </Section>

                    {/* ── Address ── */}
                    <Section title="Address">
                        {editing ? (
                            <AddressDetailsStep
                                defaultValues={tenant.address ?? {}}
                                submitLabel="Save changes"
                                onSubmit={(v) => save(() => updateAddressDetails(tenantId, v), "Could not update address")}
                            />
                        ) : tenant.address ? (
                            <dl>
                                <Row label="Address" value={tenant.address.old_add} />
                                <Row label="City" value={tenant.address.ct} />
                                <Row label="District" value={tenant.address.dt} />
                                <Row label="State" value={tenant.address.st} />
                                <Row label="Pincode" value={tenant.address.pn_code} />
                            </dl>
                        ) : (
                            <p className="text-sm text-muted-foreground">No address added yet.</p>
                        )}
                    </Section>

                    {/* ── Docs ── */}
                    <Section title="Docs">
                        {editing ? (
                            <DocsDetailsStep
                                defaultValues={tenant.doc ?? {}}
                                submitLabel="Save changes"
                                onSubmit={(v) => save(() => updateDocDetails(tenantId, v), "Could not update documents")}
                            />
                        ) : tenant.doc ? (
                            <dl>
                                <Row label="Aadhaar number" value={tenant.doc.aadhar_no} />
                                <Row label="PAN number" value={tenant.doc.pan_no} />
                                <Row label="Voter ID (optional)" value={tenant.doc.voter_no} />
                            </dl>
                        ) : (
                            <p className="text-sm text-muted-foreground">No documents added yet.</p>
                        )}
                    </Section>
                </div>
            )}

            {/* ── Delete confirmation ── */}
            <AlertDialog open={confirmOpen} onOpenChange={(o) => !deleting && setConfirmOpen(o)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="[overflow-wrap:anywhere]">Delete {tenant.name}?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This removes the tenant and their contact and address details. This cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <Button variant="outline" disabled={deleting} onClick={() => setConfirmOpen(false)}>
                            Cancel
                        </Button>
                        <Button variant="destructive" disabled={deleting} onClick={onDelete}>
                            {deleting ? "Deleting..." : "Delete"}
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </Page>
    )
}