import { useForm } from "react-hook-form"
import FormField from "@/components/common/FormField"
import StepActions from "@/components/common/StepActions"
import { Input } from "@/components/ui/input"
import type { RentalDetails } from "@/types/allotment"

interface Props {
  defaultValues: Partial<RentalDetails>
  onSubmit: (values: RentalDetails) => Promise<void>
  onBack?: () => void
  submitLabel?: string
}

const amountRules = {
  required: "Required",
  valueAsNumber: true,
  min: { value: 0, message: "Cannot be negative" },
} as const

export default function RentalDetailsStep({ defaultValues, onSubmit, onBack, submitLabel }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RentalDetails>({ defaultValues })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <FormField label="Deposit (₹)" htmlFor="deposit" error={errors.deposit?.message}>
          <Input id="deposit" type="number" min={0} {...register("deposit", amountRules)} />
        </FormField>

        <FormField label="Monthly rent (₹)" htmlFor="rent" error={errors.rent?.message}>
          <Input id="rent" type="number" min={0} {...register("rent", amountRules)} />
        </FormField>

        <FormField label="Maintenance (₹)" htmlFor="maintenance" error={errors.maintenance?.message}>
          <Input id="maintenance" type="number" min={0} {...register("maintenance", amountRules)} />
        </FormField>
      </div>

      <StepActions onBack={onBack} submitLabel={submitLabel} loading={isSubmitting} />
    </form>
  )
}