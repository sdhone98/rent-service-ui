import Page from "@/components/common/Page";
import Stepper from "@/components/common/Stepper";
import RoomAllotmentDetailsStep from "@/components/owner/RoomAllotment/RoomAllotmentDetailsStep";
import { createAllotment } from "@/features/owner/ownerApi";
import { notify, notifyApiError } from "@/lib/notify";
import type { AllotmentMasterDetails, RoomAllotmentInputDetails } from "@/types/tenant";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const steps = ["Allotment", "Extra details", "Rental details"]

export default function TempAddRoomsMasterDataView() {
    const navigate = useNavigate()
    const [step, setStep] = useState(0)
    const [roomId, setroomId] = useState<number>(0);
    const [allotmentId, setAllotmentId] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null)

    const [allotment, setAllotment] = useState<Partial<RoomAllotmentInputDetails>>({})


    const saveAllotment = async (values: RoomAllotmentInputDetails) => {
        try {
            if (roomId) {
                const { id, message } = await createAllotment(roomId, values)
                setroomId(id)
                notify.success(message ?? "Room Allotment created successfully.")
            }
            setAllotment(allotment)
            setStep(1)
        } catch (err) {
            notifyApiError(err, "Could not save user details")
        }
    }

    return (
        <Page title="Temp Rooms Master Data">
            <Stepper steps={steps} current={step} className="mb-8" />
            <div className="max-w-2xl rounded-lg border p-6">
                {error && (
                    <p className="mb-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                )}

                {step === 0 && (
                    <RoomAllotmentDetailsStep defaultValues={(allotment)} onSubmit={saveAllotment} />
                )}

                {/* {step === 1 && (
                    <RoomAllotmentDetailsStep defaultValues={(allotment)} onSubmit={saveAllotment} />
                )}

                {step === 2 && (
                    <RoomAllotmentDetailsStep defaultValues={(allotment)} onSubmit={saveAllotment} />
                )} */}

            </div>

        </Page>
    )
}