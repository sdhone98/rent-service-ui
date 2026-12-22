import FormField from "@/components/common/FormField"
import StepActions from "@/components/common/StepActions"
import { Textarea } from "@/components/ui/textarea"
import type { ComplaintInputDetails } from "@/types/complaint"
import { useForm } from "react-hook-form"

interface Props {
    defaultValues: Partial<ComplaintInputDetails>
    onSubmit: (values: ComplaintInputDetails) => Promise<void>
    onBack?: () => void
    submitLabel?: string
}


export default function ComplaintDetailsStep({ defaultValues, onSubmit, onBack, submitLabel }: Props) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ComplaintInputDetails>({ defaultValues })

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Description / notes" htmlFor="desc" error={errors.desc?.message}>
                <Textarea
                    id="desc"
                    rows={5}
                    placeholder="please add issue that you were facing..."
                    {...register("desc")}
                />
            </FormField>
            <StepActions onBack={onBack} submitLabel={submitLabel} loading={isSubmitting} />
        </form>
    )
}