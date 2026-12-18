import FormField from "@/components/common/FormField";
import type { RoomMasterInputDetails } from "@/types/roomMaster";
import { Controller, useForm } from "react-hook-form";
import DropDown, { type Option } from "@/components/common/DropDown"
import { Input } from "@/components/ui/input";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import StepActions from "@/components/common/StepActions";

interface Props {
    defaultValues: Partial<RoomMasterInputDetails>
    onSubmit: (values: RoomMasterInputDetails) => Promise<void>
    onBack?: () => void
    submitLabel?: string

}

export default function RoomMasterDetailStep({
    defaultValues, onSubmit, onBack, submitLabel
}: Props) {

    const {
        register,
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RoomMasterInputDetails>({ defaultValues })

    const buildingNamesList = useSelector(
        (state: RootState) => state.buildings
    )

    const roomsLayoutData: string[] = ["1RK", "1BHK"]


    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            <FormField label="Room Number" htmlFor="room_no" error={errors.room_no?.message}>
                <Input id="room_no" type="number" {...register("room_no", { required: "Room Number is required" })} />
            </FormField>

            <FormField label="Floor" htmlFor="flr_no" error={errors.flr_no?.message}>
                <Input id="flr_no" type="number" {...register("flr_no", { required: "Floor required" })} />
            </FormField>

            <FormField label="Building" htmlFor="build_name" error={errors.build_name?.message}>
                <Controller
                    name="build_name"
                    control={control}
                    rules={{ required: "Building is required" }}
                    render={({ field }) => (
                        <DropDown
                            id="build_name"
                            options={buildingNamesList.data.map((n) => ({
                                label: n, value: n
                            }))}
                            value={field.value ?? null}
                            onChange={field.onChange}
                            placeholder="Select Building"
                        />
                    )}
                />
            </FormField>
            <FormField label="Area" htmlFor="area" error={errors.area?.message}>
                <Input id="area" {...register("area", { required: "Area required" })} />
            </FormField>
            <FormField label="Room Layout" htmlFor="layout" error={errors.layout?.message}>
                <Controller
                    name="layout"
                    control={control}
                    rules={{ required: "Building is required" }}
                    render={({ field }) => (
                        <DropDown
                            id="layout"
                            options={roomsLayoutData.map((n) => ({
                                label: n, value: n
                            }))}
                            value={field.value ?? null}
                            onChange={field.onChange}
                            placeholder="Select Layout"
                        />
                    )}
                />
            </FormField>
            <StepActions onBack={onBack} submitLabel={submitLabel} loading={isSubmitting} />

        </form>
    )
}