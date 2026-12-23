import type { RootState } from "@/app/store"
import DropDown, { type Option } from "@/components/common/DropDown"
import Page from "@/components/common/Page"
import Stepper from "@/components/common/Stepper"
import ComplaintDetailsStep from "@/components/owner/ComplaintAdd/ComplaintDetailsStep"
import { saveComplaintDetails } from "@/features/owner/ownerApi"
import { api } from "@/lib/api"
import { notify, notifyApiError } from "@/lib/notify"
import type { ComplaintInputDetails } from "@/types/complaint"
import type { AllotmentMasterDetails } from "@/types/tenant"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

const steps = ["Issue/Complaint"]


export default function CreateComplainantsMaster() {
    const navigate = useNavigate()
    const [step, setStep] = useState(0)
    const [loading, setLoading] = useState(true)
    const [complaint, setComplaint] = useState<Partial<ComplaintInputDetails>>({ is_active: true })
    const [selectedBuilding, setSelectedBuilding] = useState<string>("All")
    const [allotmentId, setAllotmentId] = useState<number | null>(null)
    const [allotments, setAllotments] = useState<AllotmentMasterDetails[]>([])


    const { buildingNames } = useSelector(
        (state: RootState) => state.masterData.data
    )

    const buildingNameOptions: Option[] = buildingNames.map((name) => (
        { label: name, value: name }
    ))

    const allotmentOptions = allotments.map((i) => ({
        label: `${i.room_details.build_name} - ${i.room_details.room_no}`,
        value: i.id
    }))

    // Load Allotments once
    useEffect(() => {
        let cancelled = false

        async function loadAllotments() {
            try {
                const res = await api.get<AllotmentMasterDetails[]>(
                    `/worker/room-allotments/`,
                    {
                        params: { build_name: selectedBuilding },
                        showLoader: false
                    }
                )
                if (!cancelled) {
                    setAllotments(res.data)
                    if (res.data.length > 0) {
                        setAllotmentId(res.data[0].id)
                    }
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
    }, [selectedBuilding])

    const saveComplaint = async (values: ComplaintInputDetails) => {
        if (!allotmentId) return
        try {
            const res = await saveComplaintDetails(allotmentId, values)
            notify.success(res.message ?? "Complaint Created")
            navigate("/owner/complainants", { replace: true })
        } catch (err) {
            notifyApiError(err, "Could not save rental details")
        }
    }
    return (
        <Page title="Create Complaint">
            <div
                className="grid w-full gap-2 md:flex md:w-auto md:justify-end grid-cols-2"
            >
                <DropDown
                    placeholder="Select Building"
                    options={buildingNameOptions}
                    value={selectedBuilding}
                    onChange={(value) => setSelectedBuilding(String(value))}
                    className="max-w-58"
                />

                <DropDown
                    options={allotmentOptions}
                    value={allotmentId}
                    onChange={(value) => setAllotmentId(Number(value))}
                    placeholder="Select Room"
                    className="max-w-58"

                />

            </div>
            <Stepper steps={steps} current={step} className="mb-8" />
            <div className="max-w-2xl rounded-lg border p-6">

                <ComplaintDetailsStep
                    defaultValues={complaint}
                    onSubmit={saveComplaint}
                    submitLabel="Submit"
                    statusUpdate={false}

                />
            </div>
        </Page>
    )
}