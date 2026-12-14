import { Button } from "@/components/ui/button"

interface StepActionsProps {
  onBack?: () => void
  submitLabel?: string
  loading?: boolean
}

export default function StepActions({ submitLabel = "Next", loading }: StepActionsProps) {
  return (
    <div className="flex justify-between pt-2">
      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : submitLabel}
      </Button>
    </div>
  )
}