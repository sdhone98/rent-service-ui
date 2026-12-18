import FormField from "@/components/common/FormField";
import StepActions from "@/components/common/StepActions";
import { Input } from "@/components/ui/input";
import type { MeterInputDetails } from "@/types/roomMaster";
import { useForm } from "react-hook-form";


interface Props {
    defaultValues: Partial<MeterInputDetails>
    onSubmit: (values: MeterInputDetails) => Promise<void>
    onBack?: () => void
    submitLabel?: string
}

export default function MeterDetailStep({
    defaultValues, onSubmit, onBack, submitLabel,

}: Props) {

    const {
        register,
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<MeterInputDetails>({ defaultValues })

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Meter No" htmlFor="meter_no" error={errors.meter_no?.message}>
                <Input id="meter_no" type="text" {...register("meter_no", { required: "Meter number is required" })} />
            </FormField>

            <FormField label="Bu Code" htmlFor="bu_code" error={errors.bu_code?.message}>
                <Input id="bu_code" type="number" {...register("bu_code", { required: "BU Code is required" })} />
            </FormField>

            <FormField label="Connection Type (LT)" htmlFor="con_type" error={errors.con_type?.message}>
                <Input id="con_type" type="text" {...register("con_type", { required: "Conttection type is required" })} />
            </FormField>
            <StepActions onBack={onBack} submitLabel={submitLabel} loading={isSubmitting} />
        </form>


    )
}