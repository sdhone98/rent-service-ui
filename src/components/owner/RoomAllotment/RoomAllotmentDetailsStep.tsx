import DropDown from "@/components/common/DropDown"
import FormField from "@/components/common/FormField"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { RoomAllotmentInputDetails, RoomMasterDetails } from "@/types/tenant"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"

interface Props {
    defaultValues: Partial<RoomAllotmentInputDetails>
    onSubmit: (values: RoomAllotmentInputDetails) => Promise<void>
    onBack?: () => void
    submitLabel?: string
}
export default function RoomAllotmentDetailsStep({ defaultValues, onSubmit, submitLabel }: Props) {
    const [loading, setLoading] = useState(false)
    const [tenantsList, setTenantsList] = useState([])
    const [roomsMasterData, setRoomsMasterData] = useState<RoomMasterDetails[]>([])
    const [selectedRoom, setSelectedRoom] = useState("")
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RoomAllotmentInputDetails>({ defaultValues })
    const [selectedBuilding, setSelectedBuilding] = useState("")
    const [unAllocatedRooms, setUnAllocatedRooms] = useState<boolean>(false)




    const items = [
        { label: "Abhishek Apartment", value: "Abhishek Apartment" },
        { label: "Vaman Nivas", value: "Vaman Nivas" }
    ]


    // GET ROOMS
    useEffect(() => {
        let cancelled = false

        async function load() {
            try {
                setLoading(true)
                // showLoader:false → the table's own skeleton is the loading state
                const res = await api.get<RoomMasterDetails[]>("/worker/room-master/", {
                    params: {
                        free_rooms: unAllocatedRooms,
                        ...(selectedBuilding !== "All" && {
                            build_name: selectedBuilding.toUpperCase()
                        })
                    },
                    showLoader: false
                })
                if (!cancelled) setRoomsMasterData(res.data)
            } catch (err) {
                if (!cancelled) notifyApiError(err, "Could not load tenants")
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        load()
        return () => { cancelled = true }
    }, [selectedBuilding])





    return (

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex">
                <Label>
                    Select Tenant
                </Label>
            </div>
            <div className="flex gap-2">
                <DropDown
                    placeholder="Select Building"
                    label="Choose Building"
                    value={selectedBuilding}
                    onChange={
                        (item) => {
                            setSelectedBuilding(item),
                                setSelectedRoom("")
                        }
                    }
                    data={items}
                />

                <DropDown
                    placeholder="Select Room"
                    label="Choose Room"
                    value={selectedRoom}
                    onChange={setSelectedRoom}
                    data={
                        roomsMasterData.map((items) => (
                            {
                                label: String(items.room_no),
                                value: String(items.id)
                            }
                        )
                        )
                    }
                />
            </div>

            <FormField label="first name" htmlFor="f_name" error={errors.person?.message}>
                <Input id="f_name" {...register("person", { required: "Tenant is required" })} />
            </FormField>
            {/* <FormField label="first name" htmlFor="f_name" error={errors.f_name?.message}>
                <Input id="f_name" {...register("f_name", { required: "First name is required" })} />
            </FormField>
            <FormField label="middle name" htmlFor="m_name" error={errors.m_name?.message}>
                <Input id="m_name" {...register("m_name", { required: "Middle name is required" })} />
            </FormField>
            <FormField label="last name" htmlFor="l_name" error={errors.l_name?.message}>
                <Input id="l_name" {...register("l_name", { required: "Last name is required" })} />
            </FormField>

            <FormField label="Role" htmlFor="role" error={errors.role?.message}>
                <NativeSelect
                    id="role"
                    className="h-9 w-full rounded-md border-input bg-transparent text-sm"
                    {...register("role", { required: "role is required" })}
                >
                    <NativeSelectOption value="">Select role</NativeSelectOption>
                    <NativeSelectOption value="TENANT">Tenant</NativeSelectOption>
                </NativeSelect>
            </FormField>

            <StepActions submitLabel={submitLabel} loading={isSubmitting} /> */}
        </form>

    )
}