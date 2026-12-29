import FormField from "@/components/common/FormField";
import type { RoomMasterInputDetails } from "@/types/roomMaster";
import { Controller, useForm } from "react-hook-form";
import DropDown from "@/components/common/DropDown"
import { Input } from "@/components/ui/input";
import StepActions from "@/components/common/StepActions";
import { useAppSelector } from "@/app/hooks";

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

    const { data: master, status } = useAppSelector((s) => s.masterData)
    const masterLoading = status === "idle" || status === "loading"

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            <FormField label="Room Number" htmlFor="room_no" error={errors.room_no?.message}>
                <Input id="room_no" type="number" {...register("room_no", { required: "Room Number is required" })} />
            </FormField>

            <FormField label="Floor" htmlFor="flr_no" error={errors.flr_no?.message}>
                <Controller
                    name="flr_no"
                    control={control}
                    rules={{ required: "Floor required" }}
                    render={({ field }) => (
                        <DropDown
                            id="flr_no"
                            options={master.floors.map((f) => ({ value: f, label: f }))}
                            value={field.value ?? null}
                            onChange={field.onChange}
                            placeholder={masterLoading ? "Loading..." : "Select Floor"}
                            disabled={masterLoading}
                        />
                    )}
                />
            </FormField>

            <FormField label="Building" htmlFor="build_name" error={errors.build_name?.message}>
                <Controller
                    name="build_name"
                    control={control}
                    rules={{ required: "Building is required" }}
                    render={({ field }) => (
                        <DropDown
                            id="build_name"
                            options={master.buildingNames.map((b) => ({ value: b, label: b }))}
                            value={field.value ?? null}
                            onChange={field.onChange}
                            placeholder={masterLoading ? "Loading..." : "Select Building"}
                            disabled={masterLoading}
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
                            options={master.roomLayouts.map((l) => ({ value: l, label: l }))}
                            value={field.value ?? null}
                            onChange={field.onChange}
                            placeholder={masterLoading ? "Loading..." : "Select Layout"}
                            disabled={masterLoading}
                        />
                    )}
                />
            </FormField>
            <StepActions onBack={onBack} submitLabel={submitLabel} loading={isSubmitting} />

        </form>
    )
}