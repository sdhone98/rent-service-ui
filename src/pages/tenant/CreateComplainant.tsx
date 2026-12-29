import Page from "@/components/common/Page"
import ComplaintDetailsStep from "@/components/owner/ComplaintAdd/ComplaintDetailsStep"
import { Button } from "@/components/ui/button"
import { saveComplaintDetails } from "@/features/owner/ownerApi"
import { api } from "@/lib/api"
import { notify, notifyApiError } from "@/lib/notify"
import type { ComplaintInputDetails } from "@/types/complaint"
import type { AllotmentMasterDetails } from "@/types/tenant"
import { HomeIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

export default function CreateComplainant() {

    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const [complaint, setComplaint] = useState<Partial<ComplaintInputDetails>>({})

    const [allotmentId, setAllotmentId] = useState<number | null>(null)
    const [allotments, setAllotments] = useState<AllotmentMasterDetails[]>([])


    // Load Allotments once
    useEffect(() => {
        let cancelled = false

        async function loadAllotments() {
            try {
                const res = await api.get<AllotmentMasterDetails[]>(
                    `/worker/room-allotments/`,
                    { showLoader: false }
                )
                if (!cancelled) {
                    setAllotments(res.data)
                    if (res.data.length > 0) setAllotmentId(res.data[0].id)
                }
            } catch (err) {
                if (!cancelled) {
                    setAllotments([])
                    notifyApiError(err, "Could not load allotment data")
                }
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        loadAllotments()
        return () => { cancelled = true }
    }, [])


    const saveComplaint = async (values: ComplaintInputDetails) => {
        if (!allotmentId) return
        try {
            const res = await saveComplaintDetails(allotmentId, values)
            notify.success(res.message ?? "Complaint Created")
            navigate("/tenant/complainants", { replace: true })
        } catch (err) {
            notifyApiError(err, "Could not save rental details")
        }
    }

    return (
        <Page title="Create Complaint">
            <div className="flex min-w-0 flex-col gap-3">

                {/* Room picker: scrolls sideways on small screens instead of overflowing */}
                {allotments.length > 0 && (
                    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                        {allotments.map((i) => (
                            <Button
                                key={i.id}
                                size="sm"
                                className="shrink-0 whitespace-nowrap"
                                variant={allotmentId === i.id ? "secondary" : "outline"}
                                onClick={() => setAllotmentId(i.id)}
                            >
                                <HomeIcon />
                                {i.room_details.build_name} - {i.room_details.room_no}
                            </Button>
                        ))}
                    </div>
                )}

                <div className="max-w-2xl rounded-lg border p-6">

                    <ComplaintDetailsStep
                        defaultValues={complaint}
                        onSubmit={saveComplaint}
                        submitLabel="Finish"
                        statusUpdate={false}
                    />
                </div>
            </div>
        </Page>
    )
}