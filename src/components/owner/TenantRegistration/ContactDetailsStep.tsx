import { useState } from "react"
import { useForm } from "react-hook-form"
import FormField from "@/components/common/FormField"
import StepActions from "@/components/common/StepActions"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import type { ContactDetails } from "@/types/tenant"

interface Props {
  defaultValues: Partial<ContactDetails>
  onSubmit: (values: ContactDetails) => Promise<void>
  onBack?: () => void
  submitLabel?: string
}

const PHONE_RULE = {
  value: /^[0-9]{10}$/,
  message: "Enter a 10-digit number",
}

export default function ContactDetailsStep({ defaultValues, onSubmit, submitLabel }: Props) {
  // On first visit: ON. When coming back with saved data: ON only if the numbers matched.
  const [waSame, setWaSame] = useState<boolean>(
    !defaultValues.wa_no || defaultValues.wa_no === defaultValues.phn_no
  )

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactDetails>({ defaultValues })

  const submit = (values: ContactDetails) =>
    onSubmit({
      ...values,
      // Toggle ON → reuse the phone number, otherwise use what was typed
      wa_no: waSame ? values.phn_no : values.wa_no,
    })

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <FormField label="Email" htmlFor="email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          {...register("email", { required: "Email is required" })}
        />
      </FormField>

      <FormField label="Phone" htmlFor="phone" error={errors.phn_no?.message}>
        <Input
          id="phone"
          type="tel"
          placeholder="98765 43210"
          {...register("phn_no", {
            required: "Phone is required",
            pattern: PHONE_RULE,
          })}
        />
      </FormField>

      <FormField label="Alternate Phone (optional)" htmlFor="alt_phone" error={errors.alt_phn_no?.message}>
        <Input
          id="alt_phone"
          type="tel"
          placeholder="98765 43210"
          {...register("alt_phn_no", { pattern: PHONE_RULE })}
        />
      </FormField>

      <div className="inline-flex items-center gap-2">
        <Switch
          id="wa-same"
          size="sm"
          checked={waSame}
          onCheckedChange={setWaSame}
          aria-label="WhatsApp number is same as phone"
        />
        <Label htmlFor="wa-same" className="text-sm font-medium">
          WhatsApp number is same as phone
        </Label>
      </div>

      {!waSame && (
        <FormField label="WhatsApp Number" htmlFor="wa_no" error={errors.wa_no?.message}>
          <Input
            id="wa_no"
            type="tel"
            {...register("wa_no", {
              required: "WhatsApp number is required",
              pattern: PHONE_RULE,
            })}
          />
        </FormField>
      )}

      <StepActions submitLabel={submitLabel} loading={isSubmitting} />
    </form>
  )
}