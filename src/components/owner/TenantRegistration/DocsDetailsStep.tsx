import { useForm } from "react-hook-form"
import FormField from "@/components/common/FormField"
import StepActions from "@/components/common/StepActions"
import { Input } from "@/components/ui/input"
import type { DocsDetails } from "@/types/tenant"

interface Props {
    defaultValues: Partial<DocsDetails>
    onSubmit: (values: DocsDetails) => Promise<void>
    submitLabel?: string
}

export default function DocsDetailsStep({ defaultValues, onSubmit, submitLabel }: Props) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<DocsDetails>({ defaultValues })

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Aadhar Number" htmlFor="aadhar_no" error={errors.aadhar_no?.message}>
                <Input
                    id="aadhar_no"
                    maxLength={12}
                    inputMode="numeric"
                    {...register("aadhar_no", {
                        required: "Aadhar number is required",
                        minLength: {
                            value: 12,
                            message: "Aadhar number must be exactly 12 digits",
                        },
                        maxLength: {
                            value: 12,
                            message: "Aadhar number must be exactly 12 digits",
                        },
                        pattern: {
                            value: /^[0-9]{12}$/,
                            message: "Please enter correct aadhar details",
                        },
                    })}
                />
            </FormField>
            <FormField label="Pan Number" htmlFor="pan_no" error={errors.pan_no?.message}>
                <Input id="pan_no" maxLength={10}
                    style={{ textTransform: "uppercase" }}
                    {...register("pan_no", {
                        required: "Pan number is required",
                        minLength: {
                            value: 10,
                            message: "Pan number must be exactly 10 digits",
                        },
                        maxLength: {
                            value: 10,
                            message: "Pan number must be exactly 10 digits",
                        },
                        pattern: {
                            value: /^[a-zA-Z0-9]{10}$/,
                            message: "Please enter correct pan details",
                        },
                    })} />
            </FormField>
            <FormField label="Voter Number (optional)" htmlFor="voter_no" error={errors.voter_no?.message}>
                <Input id="voter_no"
                    style={{ textTransform: "uppercase" }}
                    {...register("voter_no")} />
            </FormField>
            <StepActions submitLabel={submitLabel} loading={isSubmitting} />
        </form>
    )
}