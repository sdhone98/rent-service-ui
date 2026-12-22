import FormField from "@/components/common/FormField"
import StepActions from "@/components/common/StepActions"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import type { ComplaintInputDetails } from "@/types/complaint"
import { Controller, useForm } from "react-hook-form"

interface Props {
    defaultValues: Partial<ComplaintInputDetails>
    onSubmit: (values: ComplaintInputDetails) => Promise<void>
    onBack?: () => void
    submitLabel?: string
}


export default function ComplaintDetailsStep({ defaultValues, onSubmit, onBack, submitLabel }: Props) {
    const {
        register,
        control,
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

            <Controller
                key={"is_active"}
                name={"is_active"}
                control={control}
                render={({ field }) => (
                    <div className="flex items-center justify-between rounded-full border p-3">
                        <Label htmlFor={"is_active"}>{"Complaint Status"}</Label>
                        <Switch
                            id={"is_active"}
                            checked={field.value}
                            onCheckedChange={field.onChange}
                        />
                    </div>
                )}
            />
            <StepActions onBack={onBack} submitLabel={submitLabel} loading={isSubmitting} />
        </form>
    )
}