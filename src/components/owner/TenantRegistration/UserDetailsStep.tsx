import { useForm } from "react-hook-form"
import FormField from "@/components/common/FormField"
import StepActions from "@/components/common/StepActions"
import { Input } from "@/components/ui/input"
import type { UserDetails } from "@/types/tenant"
import {
    NativeSelect,
    NativeSelectOption,
} from "@/components/ui/native-select"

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

            <StepActions submitLabel={submitLabel} loading={isSubmitting} />
        </form>
    )
}