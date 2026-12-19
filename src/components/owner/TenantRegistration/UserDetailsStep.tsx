import { useForm } from "react-hook-form"
import FormField from "@/components/common/FormField"
import StepActions from "@/components/common/StepActions"
import { Input } from "@/components/ui/input"
import type { UserDetails } from "@/types/tenant"

interface Props {
    defaultValues: Partial<UserDetails>
    onSubmit: (values: UserDetails) => Promise<void>
    onBack?: () => void
    submitLabel?: string
}

export default function UserDetailsStep({ defaultValues, onSubmit, submitLabel }: Props) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<UserDetails>({ defaultValues })

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="first name" htmlFor="f_name" error={errors.f_name?.message}>
                <Input id="f_name"
                    style={{ textTransform: "uppercase" }}
                    {...register("f_name", { required: "First name is required" })} />
            </FormField>
            <FormField label="middle name" htmlFor="m_name" error={errors.m_name?.message}>
                <Input id="m_name"
                    style={{ textTransform: "uppercase" }}
                    {...register("m_name", { required: "Middle name is required" })} />
            </FormField>
            <FormField label="last name" htmlFor="l_name" error={errors.l_name?.message}>
                <Input id="l_name"
                    style={{ textTransform: "uppercase" }}
                    {...register("l_name", { required: "Last name is required" })} />
            </FormField>
            <StepActions submitLabel={submitLabel} loading={isSubmitting} />
        </form>
    )
}