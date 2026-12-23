import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AllotmentMasterDetails } from "@/types/tenant";
import { ArrowLeft, Check, Pencil, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AllotmentExtraDetailsStep from "@/components/owner/RoomAllotment/AllotmentExtraDetailsStep";
import RentalDetailsStep from "@/components/owner/RoomAllotment/RentalDetailsStep";
import { deAllotment, getAllotment, updateExtraDetails, updateRentalDetails } from "@/features/owner/ownerApi";
import { notify, notifyApiError } from "@/lib/notify";
import axios from "axios";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";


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
    const allotmentId = Number(id)
    const navigate = useNavigate()

    const [allotment, setAllotment] = useState<AllotmentMasterDetails | null>(null)
    const [editing, setEditing] = useState(false)
    const [confirmOpen, setConfirmOpen] = useState(false)
    const [deleting, setDeleting] = useState(false)

    const load = useCallback(async () => {
        try {
            const res = await getAllotment(allotmentId)
            setAllotment(res.data)
        } catch (err) {
            notifyApiError(err, "Could not Allotment data")
            if (axios.isAxiosError(err) && err.response?.status === 404) {
                navigate("/owner/tenants", { replace: true })
            }
        }
    }, [allotmentId, navigate])

    useEffect(() => { load() }, [load])

    // Runs an update call, then refreshes this page and marks the list stale
    const save = async (fn: () => Promise<{ message?: string }>, fallback: string) => {
        try {
            const res = await fn()
            notify.success(res.message ?? "Changes saved")
            await load()
        } catch (err) {
            notifyApiError(err, fallback)
        }
    }

    const onDelete = async () => {
        setDeleting(true)
        try {
            const res = await deAllotment(allotmentId)
            notify.success(res.message ?? "Room deleted")
            navigate("/owner/rooms", { replace: true })
        } catch (err) {
            notifyApiError(err, "Could not delete tenant")
            setDeleting(false)
        }
    }


    const backButton = (
        <Button variant="outline" onClick={() => navigate("/owner/rooms")}>
            <ArrowLeft />
            Back
        </Button>
    )

    return (
        <Page
            title={`Allotment`}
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
                        De Allotment
                    </Button>
                </div>
            }
        >
            <div className="grid gap-6 lg:grid-cols-2">

                {/* ── Allotment ── */}
                <Section title="Room Master Data">
                    <dl>
                        <Row label="Building" value={allotment?.room_details.build_name} />
                        <Row label="Room No" value={allotment?.room_details.room_no} />
                        <Row label="Floor" value={allotment?.room_details.flr_no} />
                        <Row label="Area" value={allotment?.room_details.area} />
                        <Row label="Address" value={allotment?.room_details.add} />
                    </dl>
                </Section>

                <Section title="Tenant Details">
                    <dl>
                        <Row label="Tenant Name" value={allotment?.person_details.name} />
                        <Row label="Username" value={allotment?.person_details.username} />
                        <Row label="Phone Number" value={allotment?.person_details.contact?.phn_no} />
                        <Row label="Alternet Phone Number" value={allotment?.person_details.contact?.alt_phn_no} />
                        <Row label="WhatsApp Number" value={allotment?.person_details.contact?.wa_no} />
                    </dl>
                </Section>

                {/* ── Room Extra Details ── */}
                <Section title="Room condition">
                    {editing ? (
                        <AllotmentExtraDetailsStep
                            defaultValues={{
                                agg_available: allotment?.allotment_extra?.agg_available,
                                is_painted: allotment?.allotment_extra?.is_painted,
                                is_grill: allotment?.allotment_extra?.is_grill,
                                is_water_tank: allotment?.allotment_extra?.is_water_tank,
                                is_ele_bill_clear: allotment?.allotment_extra?.is_ele_bill_clear,
                                desc: allotment?.allotment_extra?.desc,
                            }}
                            submitLabel="Save changes"
                            onSubmit={(v) => save(() => updateExtraDetails(Number(allotment?.allotment_extra?.id), v), "Could not update allotement extra details")}
                        />
                    ) : (
                        <dl>
                            <div className="grid gap-3 sm:grid-cols-2 mb-4">

                                <div className="flex items-center justify-between rounded-full border p-3">
                                    <Label>Agreement available</Label>
                                    <Switch
                                        checked={Boolean(allotment?.allotment_extra?.agg_available)}
                                    />
                                </div>

                                <div className="flex items-center justify-between rounded-full border p-3">
                                    <Label >Room is painted</Label>
                                    <Switch
                                        checked={Boolean(allotment?.allotment_extra?.is_painted)}
                                    />
                                </div>

                                <div className="flex items-center justify-between rounded-full border p-3">
                                    <Label >Water tank available</Label>
                                    <Switch
                                        checked={Boolean(allotment?.allotment_extra?.is_water_tank)}
                                    />
                                </div>

                                <div className="flex items-center justify-between rounded-full border p-3">
                                    <Label >Window grill fitted</Label>
                                    <Switch
                                        checked={Boolean(allotment?.allotment_extra?.is_grill)}
                                    />
                                </div>

                                <div className="flex items-center justify-between rounded-full border p-3">
                                    <Label >Electricity bill cleared</Label>
                                    <Switch
                                        checked={Boolean(allotment?.allotment_extra?.is_ele_bill_clear)}
                                    />
                                </div>
                            </div>

                            <Label className="pb-2">Description / notes</Label>
                            <Textarea
                                id="desc"
                                rows={4}
                                value={allotment?.allotment_extra?.desc}
                                contentEditable={true}
                            />
                        </dl>
                    )}
                </Section>


                {/* ── Rent Details ── */}
                <Section title="Rent details">
                    {editing ? (
                        <RentalDetailsStep
                            defaultValues={{
                                deposit: allotment?.rental_detail?.deposit,
                                rent: allotment?.rental_detail?.rent,
                                maintenance: allotment?.rental_detail?.maintenance,
                            }}
                            submitLabel="Save changes"
                            onSubmit={(v) => save(() => updateRentalDetails(Number(allotment?.rental_detail?.id), v), "Could not update rental details")}
                        />
                    ) : (
                        <dl>
                            <Row label="Deposit (₹)" value={allotment?.rental_detail?.deposit} />
                            <Row label="Monthly Rent (₹)" value={allotment?.rental_detail?.rent} />
                            <Row label="Maintenance (₹)" value={allotment?.rental_detail?.maintenance} />
                        </dl>
                    )}
                </Section>

            </div>

            {/* ── Delete confirmation ── */}
            <AlertDialog open={confirmOpen} onOpenChange={(o) => !deleting && setConfirmOpen(o)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>De Allotment</AlertDialogTitle>
                        <h2 className="text-lg font-semibold">{allotment?.person_details.name}</h2>
                        <p className="text-sm font-normal">{`${allotment?.room_details.build_name} - ${allotment?.room_details.room_no}`}</p>
                        <AlertDialogDescription>
                            This De-Allot the room and their meter details. This cannot be undone.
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