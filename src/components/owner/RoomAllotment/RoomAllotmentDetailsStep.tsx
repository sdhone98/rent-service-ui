import { Controller, useForm } from "react-hook-form"
import FormField from "@/components/common/FormField"
import StepActions from "@/components/common/StepActions"
import type { AllotmentDetails } from "@/types/allotment"
import DropDown, { type Option } from "@/components/common/DropDown"
import { DatePicker } from "@/components/common/DatePicker"
import { format, parse } from "date-fns"

interface Props {
    defaultValues: Partial<AllotmentDetails>
    rooms: Option[]
    persons: Option[]
    optionsLoading?: boolean
    onSubmit: (values: AllotmentDetails) => Promise<void>
    onBack?: () => void
    submitLabel?: string
}

const toDate = (s?: string) => (s ? parse(s, "yyyy-MM-dd", new Date()) : undefined)
const toApiString = (d?: Date) => (d ? format(d, "yyyy-MM-dd") : "")


export default function AllotmentDetailsStep({
    defaultValues, rooms, persons, optionsLoading, onSubmit, onBack, submitLabel,
}: Props) {
    
    const {
        register,
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<AllotmentDetails>({ defaultValues })


    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Room" htmlFor="room" error={errors.room?.message}>
                <Controller
                    name="room"
                    control={control}
                    rules={{ required: "Room is required" }}
                    render={({ field }) => (
                        <DropDown
                            id="room"
                            options={rooms}
                            value={field.value ?? null}
                            onChange={field.onChange}
                            placeholder={optionsLoading ? "Loading rooms..." : "Select a room"}
                            disabled={optionsLoading}
                        />
                    )}
                />
            </FormField>

            <FormField label="Tenant" htmlFor="person" error={errors.person?.message}>
                <Controller
                    name="person"
                    control={control}
                    rules={{ required: "Tenant is required" }}
                    render={({ field }) => (
                        <DropDown
                            id="person"
                            options={persons}
                            value={field.value ?? null}
                            onChange={field.onChange}
                            placeholder={optionsLoading ? "Loading tenants..." : "Select a tenant"}
                            disabled={optionsLoading}
                        />
                    )}
                />
            </FormField>

            <FormField label="Start date" htmlFor="start_date" error={errors.start_date?.message}>
                <Controller
                    name="start_date"
                    control={control}
                    rules={{ required: "Start date is required" }}
                    render={({ field }) => (
                        <DatePicker
                            id="start_date"
                            value={toDate(field.value)}
                            onChange={(d) => field.onChange(toApiString(d))}
                            placeholder="Select start date"
                        />
                    )}
                />
            </FormField>

            <StepActions onBack={onBack} submitLabel={submitLabel} loading={isSubmitting} />
        </form>
    )
}