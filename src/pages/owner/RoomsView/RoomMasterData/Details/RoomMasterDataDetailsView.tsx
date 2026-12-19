import { useAppDispatch, useAppSelector } from "@/app/hooks";
import Page from "@/components/common/Page";
import MeterDetailStep from "@/components/owner/RoomMasterAdd/MeterDetailStep";
import RoomMasterDetailStep from "@/components/owner/RoomMasterAdd/RoomMasterDetailStep";
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { deleteRoomMaster, getRoomMaster, updateRoomMaster, updateRoomMeter } from "@/features/owner/ownerApi";
import { notify, notifyApiError } from "@/lib/notify";
import type { RoomMasterDetails } from "@/types/tenant";
import axios from "axios";
import { ArrowLeft, Check, Pencil, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";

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

export default function RoomMasterDataDetailsView() {

    const { id } = useParams()
    const roomId = Number(id)
    const navigate = useNavigate()
    const dispatch = useAppDispatch()

    const [room, setRoom] = useState<RoomMasterDetails | null>(null)
    const [editing, setEditing] = useState(false)
    const [confirmOpen, setConfirmOpen] = useState(false)
    const [deleting, setDeleting] = useState(false)


    const load = useCallback(async () => {
        try {
            const res = await getRoomMaster(roomId)
            setRoom(res.data)
        } catch (err) {
            notifyApiError(err, "Could not load room data")
            if (axios.isAxiosError(err) && err.response?.status === 404) {
                navigate("/owner/tenants", { replace: true })
            }
        }
    }, [roomId, navigate])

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
            const res = await deleteRoomMaster(roomId)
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

    // First visit with nothing cached: skeleton while the API responds
    if (!room) {
        return (
            <Page title="Tenant details" actions={backButton}>
                <div className="grid gap-6 lg:grid-cols-2">
                    <Skeleton className="h-56" />
                    <Skeleton className="h-56" />
                    <Skeleton className="h-40 lg:col-span-2" />
                </div>
            </Page>
        )
    }

    return (
        <Page
            title={`${room?.build_name} - ${room?.room_no}`}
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
                {/* ── Room Master ── */}
                <Section title="Room Master Data">
                    {editing ? (
                        <RoomMasterDetailStep
                            defaultValues={{
                                room_no: room.room_no,
                                flr_no: room.flr_no,
                                build_name: room.build_name,
                                area: room.area,
                                layout: room.layout
                            }}
                            submitLabel="Save changes"
                            onSubmit={(v) => save(() => updateRoomMaster(roomId, v), "Could not room details")}
                        />
                    ) : (
                        <dl>
                            <Row label="Room No" value={room.room_no} />
                            <Row label="Floor" value={room.flr_no} />
                            <Row label="Building" value={room.build_name} />
                            <Row label="Area" value={room.area} />
                            <Row label="Layout" value={room.layout} />
                            <Row label="Address" value={room.add} />
                        </dl>
                    )}
                </Section>

                {/* ── Meter Details ── */}
                <Section title="Meter Details">
                    {editing ? (
                        <MeterDetailStep
                            defaultValues={{
                                meter_no: room.meter?.meter_no,
                                bu_code: room.meter?.bu_code,
                                con_type: room.meter?.con_type
                            }}
                            submitLabel="Save changes"
                            onSubmit={(v) => save(() => updateRoomMeter(roomId, v), "Could not meter details")}
                        />
                    ) : (
                        <dl>
                            <Row label="Meter No" value={room.meter?.meter_no} />
                            <Row label="BU Code" value={room.meter?.bu_code} />
                            <Row label="Con Type" value={room.meter?.con_type} />
                        </dl>
                    )}
                </Section>


            </div>
            {/* ── Delete confirmation ── */}
            <AlertDialog open={confirmOpen} onOpenChange={(o) => !deleting && setConfirmOpen(o)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete {`${room.build_name} - ${room.room_no}`}?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This removes the room master data and their meter details. This cannot be undone.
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