import Page from "@/components/common/Page"
import PasswordResetDetailsStep from "@/components/owner/TenantRegistration/PasswordResetDetailsStep"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { TenantAllDetails } from "@/types/tenant"
import { ArrowLeft, ExternalLink, Info, Loader2, Lock, Plus, RotateCcwKey } from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"
import { useNavigate } from "react-router-dom"

const formatDateTime = (iso?: string) =>
    iso ? new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso)) : "—"



function Section({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
    return (
        <Card className={className}>
            <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
            <CardContent>{children}</CardContent>
        </Card>
    )
}

function Row({ label, value }: { label: string; value?: ReactNode }) {
    return (
        <div className="flex justify-between gap-4 border-b py-2 text-sm last:border-0">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-medium">{value || "—"}</dd>
        </div>
    )
}



export default function TenantPersonalDetails() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [passwordResetBTN, setPasswordResetBTN] = useState(false)
    const [tenant, setTenant] = useState<TenantAllDetails>()
    const details = tenant?.name


    useEffect(() => {
        let cancelled = false

        async function load() {
            try {
                setLoading(true)

                const res = await api.get<TenantAllDetails>("/worker/users/0/", {
                    showLoader: false
                })
                if (!cancelled) setTenant(res.data)

            } catch (err) {
                if (!cancelled) notifyApiError(err, "Could not tenant data")
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        load()

        return () => {
            cancelled = true
        }
    }, [])

    return (
        <Page
            title="Peronal Details"
            actions={
                <Button
                    onClick={() => {
                        setPasswordResetBTN(!passwordResetBTN)
                    }}>
                    {passwordResetBTN && <ArrowLeft />}
                    {passwordResetBTN ? "Back" : "Password Reset"}
                    {!passwordResetBTN && <ExternalLink />}
                </Button>
            }
        >
            {loading && (
                <div role="status" className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    <Loader2 className="h-5 w-5 shrink-0 animate-spin" />
                    Loading tenant data. This may take a moment.
                </div>
            )}

            {!loading && !details && (
                <div className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    <Info className="h-5 w-5 shrink-0" />
                    {"No Tenant details to show yet."}
                </div>
            )}
            {details && !passwordResetBTN && (
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* ── Personal details ── */}
                    <Section title="Personal details">
                        <dl>
                            <Row label="Name" value={tenant.name} />
                            <Row label="Username" value={`@${tenant.username}`} />
                            <Row label="Role" value={tenant.role} />
                            <Row label="Added on" value={formatDateTime(tenant.ts)} />
                        </dl>
                    </Section>

                    {/* ── Contact details ── */}
                    <Section title="Contact details">
                        <dl>
                            <Row label="Email" value={tenant.contact?.email} />
                            <Row label="Phone" value={tenant.contact?.phn_no} />
                            <Row label="Alternate phone" value={tenant.contact?.alt_phn_no} />
                            <Row label="WhatsApp" value={tenant.contact?.wa_no} />
                        </dl>
                    </Section>

                    {/* ── Address details ── */}
                    <Section title="Address details">
                        <dl>
                            <Row label="Address" value={tenant.address?.old_add} />
                            <Row label="City" value={tenant.address?.ct} />
                            <Row label="District" value={tenant.address?.dt} />
                            <Row label="State" value={tenant.address?.st} />
                            <Row label="Pincode" value={tenant.address?.pn_code} />
                        </dl>
                    </Section>

                    {/* ── Documents ── */}
                    <Section title="Documents">
                        <dl>
                            <Row label="Addhar Number" value={tenant.doc?.aadhar_no} />
                            <Row label="Pan Number" value={tenant.doc?.pan_no} />
                            <Row label="Voter Number (optional)" value={tenant.doc?.voter_no} />
                        </dl>
                    </Section>



                </div>
            )}

            {(details && passwordResetBTN) && (
                <>
                    {/* ── Passowrd Reset ── */}
                    <PasswordResetDetailsStep
                        userId={tenant?.id}
                        onSuccess={() => setPasswordResetBTN(!passwordResetBTN)}
                    />
                </>

            )}

        </Page>
    )
}