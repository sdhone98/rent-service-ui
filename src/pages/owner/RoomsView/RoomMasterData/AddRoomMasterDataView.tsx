import Page from "@/components/common/Page";
import Stepper from "@/components/common/Stepper";
import MeterDetailStep from "@/components/owner/RoomMasterAdd/MeterDetailStep";
import RoomMasterDetailStep from "@/components/owner/RoomMasterAdd/RoomMasterDetailStep";
import { createRoomMaster, createRoomMeter } from "@/features/owner/ownerApi";
import { notify, notifyApiError } from "@/lib/notify";
import type { MeterInputDetails, RoomMasterInputDetails } from "@/types/roomMaster";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const steps = ["Room Details", "Meter Details"]


export default function AddRoomMasterDataView() {
    const navigate = useNavigate()


    const [step, setStep] = useState(0)
    const [roomId, setRoomId] = useState<number | null>(null)

    const [details, setDetails] = useState<Partial<RoomMasterInputDetails>>({})
    const [meterDetails, setMeteretails] = useState<Partial<MeterInputDetails>>({})


    // Save Room Master Details
    const saveDetails = async (values: RoomMasterInputDetails) => {
        try {
            const { id, message } = await createRoomMaster(values)
            notify.success(message ?? "Room Master Details created")
            setRoomId(id)
            setStep(1)
        } catch (err) {
            notifyApiError(err, "Could not save room master details")
        }
    }

    // Save Room Meter Details
    const saveMeterDetails = async (values: MeterInputDetails) => {
        try {
            if (roomId) {
                const res = await createRoomMeter(roomId, values)
                notify.success(res.message ?? "Meter Details created")
                navigate("/owner/rooms", { replace: true })
            } else {
                notify.warning("Please select room first")
            }

        } catch (err) {
            notifyApiError(err, "Could not save meter details")
        }
    }

    return (
        <Page title="Room Master Data">
            <Stepper steps={steps} current={step} className="mb-8" />
            <div className="max-w-2xl rounded-lg border p-6">
                {step === 0 && (
                    <RoomMasterDetailStep
                        defaultValues={details}
                        onSubmit={saveDetails}
                    />
                )}

                {step === 1 && (
                    <MeterDetailStep
                        defaultValues={meterDetails}
                        onSubmit={saveMeterDetails}
                    />
                )}

            </div>
        </Page>
    )
}