import Page from "@/components/common/Page";
import ComplaintDetailsStep from "@/components/owner/ComplaintAdd/ComplaintDetailsStep";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getComplaintDetails, updateComplaintDetails } from "@/features/owner/ownerApi";
import { notify, notifyApiError } from "@/lib/notify";
import type { ComplainantsDetails } from "@/types/tenant";
import axios from "axios";
import { ArrowLeft, BadgeCheckIcon, BadgeExclamationPoint, Check, Pencil, Trash2 } from "lucide-react"
import { useCallback, useEffect, useState, type ReactNode } from "react"
import { useNavigate, useParams } from "react-router-dom"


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


export default function AllotmentDetailsView() {

    const { id } = useParams()
    const complaintId = Number(id)
    const navigate = useNavigate()

    const [editing, setEditing] = useState(false)
    const [confirmOpen, setConfirmOpen] = useState(false)
    const [complaint, setComplaint] = useState<ComplainantsDetails | null>(null)



    const backButton = (
        <Button variant="outline" onClick={() => navigate("/owner/complainants")}>
            <ArrowLeft />
            Back
        </Button>
    )


    const load = useCallback(async () => {
        try {
            const res = await getComplaintDetails(complaintId)
            setComplaint(res.data)
        } catch (err) {
            notifyApiError(err, "Could not Allotment data")
            if (axios.isAxiosError(err) && err.response?.status === 404) {
                navigate("/owner/tenants", { replace: true })
            }
        }
    }, [complaintId, navigate])

    useEffect(() => { load() }, [load])


    const save = async (fn: () => Promise<{ message?: string }>, fallback: string) => {
        try {
            const res = await fn()
            notify.success(res.message ?? "Changes saved")
            await load()
        } catch (err) {
            notifyApiError(err, fallback)
        }
    }

    return (
        <Page
            title={`Complaint`}
            actions={
                <div className="flex gap-1">
                    {backButton}
                    {editing ? (
                        <Button onClick={() => setEditing(false)}>
                            <Check />
                            Done
                        </Button>
                    ) : (
                        <Button onClick={() => setEditing(true)}>
                            <Pencil />
                            Edit
                        </Button>
                    )}
                    <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
                        <Trash2 />
                        Delete
                    </Button>
                </div>
            }
        >
            <div className="grid gap-6 lg:grid-cols-2">

                {/* ── Complaint Details ── */}
                <Section title="Complaint details">
                    {editing ? (
                        <ComplaintDetailsStep
                            defaultValues={{
                                desc: complaint?.desc,
                                is_active: complaint?.is_active


                            }}
                            submitLabel="Save changes"
                            onSubmit={(v) => save(() => updateComplaintDetails(Number(complaintId), v), "Could not update complaint details")}
                            statusUpdate={true}
                        />
                    ) : (
                        <dl>
                            <Row
                                label="Complaint Status"
                                value={
                                    <Badge
                                        variant={complaint?.is_active ? "destructive" : "secondary"}
                                    >{complaint?.is_active ? <BadgeExclamationPoint /> :
                                        <BadgeCheckIcon />}{complaint?.is_active ? "Un-Resolved" : "Resolved"}
                                    </Badge>
                                }
                            />
                            <Row label="Complaint Date" value={formatDateTime(complaint?.ts)} />
                            <Row label="Complaint Resolve Date" value={formatDateTime(complaint?.resolve_date)} />
                            <Label className="py-2 font-thin text-muted-foreground">Description / notes</Label>
                            <Textarea
                                id="desc"
                                rows={4}
                                value={complaint?.desc}
                                contentEditable={false}
                            />

                        </dl>
                    )}
                </Section>

            </div>



        </Page>

    )

}