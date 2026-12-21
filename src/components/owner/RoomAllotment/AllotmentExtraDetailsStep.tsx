import { Controller, useForm } from "react-hook-form"
import FormField from "@/components/common/FormField"
import StepActions from "@/components/common/StepActions"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import type { AllotmentExtraDetails } from "@/types/allotment"

interface Props {
  defaultValues: Partial<AllotmentExtraDetails>
  onSubmit: (values: AllotmentExtraDetails) => Promise<void>
  onBack?: () => void
  submitLabel?: string
}

type ToggleName = Exclude<keyof AllotmentExtraDetails, "desc">

// Adjust the labels to your own wording
const toggles: { name: ToggleName; label: string }[] = [
  { name: "agg_available", label: "Agreement available" },
  { name: "is_painted", label: "Room is painted" },
  { name: "is_water_tank", label: "Water tank available" },
  { name: "is_grill", label: "Window grill fitted" },
  { name: "is_ele_bill_clear", label: "Electricity bill cleared" },
]

export default function AllotmentExtraDetailsStep({ defaultValues, onSubmit, onBack, submitLabel }: Props) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AllotmentExtraDetails>({
    defaultValues: {
      agg_available: false,
      is_painted: false,
      is_water_tank: false,
      is_grill: false,
      is_ele_bill_clear: false,
      desc: "",
      ...defaultValues,
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {toggles.map(({ name, label }) => (
          <Controller
            key={name}
            name={name}
            control={control}
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-full border p-3">
                <Label htmlFor={name}>{label}</Label>
                <Switch
                  id={name}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </div>
            )}
          />
        ))}
      </div>

      <FormField label="Description / notes" htmlFor="desc" error={errors.desc?.message}>
        <Textarea
          id="desc"
          rows={4}
          placeholder="Anything else about the room's condition..."
          {...register("desc")}
        />
      </FormField>

      <StepActions onBack={onBack} submitLabel={submitLabel} loading={isSubmitting} />
    </form>
  )
}