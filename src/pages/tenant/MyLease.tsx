import Page from "@/components/common/Page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { AllotmentMasterDetails } from "@/types/tenant"
import { HomeIcon, Info, Loader2 } from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"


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


export default function MyLease() {
    const [loading, setLoading] = useState(false)
    const [allotment, setAllotment] = useState<AllotmentMasterDetails>()
    const [allotments, setAllotments] = useState<AllotmentMasterDetails[]>()

    const details = allotment?.id



    useEffect(() => {
        let cancelled = false

        async function load() {
            try {
                setLoading(true)

                const res = await api.get<AllotmentMasterDetails[]>("/worker/room-master/room-allotments/0/", {
                    showLoader: false
                })

                if (!cancelled) {
                    setAllotments(res.data)
                    if (res.data.length > 0) setAllotment(res.data[0])
                }

            } catch (err) {
                if (!cancelled) notifyApiError(err, "Could not load tenants")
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
        <Page title="My Lease">
            <div className="flex min-w-0 flex-col gap-3">

                {loading && (
                    <div role="status" className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                        <Loader2 className="h-5 w-5 shrink-0 animate-spin" />
                        Loading tenant room allocation data. This may take a moment.
                    </div>
                )}

                {!loading && !details && (
                    <div className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                        <Info className="h-5 w-5 shrink-0" />
                        {"No Tenant allocation to show yet."}
                    </div>
                )}
                {(details && allotments) && (
                    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                        {allotments.map((i) => (
                            <Button
                                key={i.id}
                                size="sm"
                                className="shrink-0 whitespace-nowrap"
                                variant={allotment.id === i.id ? "secondary" : "outline"}
                                onClick={() => setAllotment(i)}
                            >
                                <HomeIcon />
                                {i.room_details.build_name} - {i.room_details.room_no}
                            </Button>
                        ))}
                    </div>
                )}
                {details && (<div className="grid gap-6 lg:grid-cols-2">
                    {/* ── Room Master ── */}
                    <Section title="Room details">
                        <dl>
                            <Row label="Building" value={allotment?.room_details.build_name} />
                            <Row label="Room No" value={allotment?.room_details.room_no} />
                            <Row label="Floor" value={allotment?.room_details.flr_no} />
                            <Row label="Area" value={allotment?.room_details.area} />
                            <Row label="Layout" value={allotment?.room_details.layout} />
                            <Row label="Address" value={allotment?.room_details.add} />
                        </dl>
                    </Section>

                    {/* ── Meter Details ── */}
                    <Section title="Meter details">
                        <dl>
                            <Row label="Meter No" value={allotment?.room_details.meter?.meter_no} />
                            <Row label="BU Code" value={allotment?.room_details.meter?.bu_code} />
                            <Row label="Con Type" value={allotment?.room_details.meter?.con_type} />
                        </dl>
                    </Section>

                    {/* ── Allotment details ── */}
                    <Section title="Allotment details">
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
                    </Section>

                    {/* ── Rent Details── */}
                    <Section title="Documents">
                        <dl>
                            <Row label="Deposit (₹)" value={allotment?.rental_detail?.deposit} />
                            <Row label="Monthly Rent (₹)" value={allotment?.rental_detail?.rent} />
                            <Row label="Maintenance (₹)" value={allotment?.rental_detail?.maintenance} />
                        </dl>
                    </Section>

                </div>)}

            </div>
        </Page>
    )
}