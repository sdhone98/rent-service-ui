import { useForm } from "react-hook-form"
import FormField from "@/components/common/FormField"
import StepActions from "@/components/common/StepActions"
import { Input } from "@/components/ui/input"
import type { AddressDetails } from "@/types/tenant"

interface Props {
    defaultValues: Partial<AddressDetails>
    onSubmit: (values: AddressDetails) => Promise<void>
    onBack?: () => void
    submitLabel?: string
}

export default function AddressDetailsStep({ defaultValues, onSubmit, submitLabel }: Props) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<AddressDetails>({ defaultValues })

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Old Address" htmlFor="old_add" error={errors.old_add?.message}>
                <Input id="old_add" {...register("old_add", { required: "Address is required" })} />
            </FormField>

            <div className="grid gap-4 sm:grid-cols-3">
                <FormField label="City" htmlFor="city" error={errors.ct?.message}>
                    <Input id="city" {...register("ct", { required: "City is required" })} />
                </FormField>
                <FormField label="Pincode" htmlFor="pincode" error={errors.pn_code?.message}>
                    <Input
                        id="pincode"
                        {...register("pn_code", {
                            required: "Pincode is required",
                            pattern: { value: /^[0-9]{6}$/, message: "Enter a 6-digit pincode" },
                        })}
                    />
                </FormField>
            </div>

            <StepActions submitLabel={submitLabel} loading={isSubmitting} />
        </form>
    )
}