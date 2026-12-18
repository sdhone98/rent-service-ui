// import { DatePicker } from "@/components/common/DatePicker"
// import DropDown, { type Option } from "@/components/common/DropDown"
// import FormField from "@/components/common/FormField"
// import StepActions from "@/components/common/StepActions"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Switch } from "@/components/ui/switch"
// import type { TransactionInputDetails } from "@/types/transactions"
// import { parseISO } from "date-fns"
// import { Controller, useForm } from "react-hook-form"

// interface Props {
//     defaultValues: Partial<TransactionInputDetails>
//     allotedRooms: Option[]
//     optionsLoading?: boolean
//     onSubmit: (values: TransactionInputDetails) => Promise<void>
//     onBack?: () => void
//     submitLabel?: string
// }

// const paymentMode = ["CASH", "CHEQUE", "UPI", "IMPS/NEFT"]
// const toDate = (s?: string) => (s ? parseISO(s) : undefined)

// export default function TransactionAddDetailsStep({
//     defaultValues, allotedRooms, optionsLoading, onSubmit, onBack, submitLabel,

// }: Props) {

//     const {
//         register,
//         control,
//         handleSubmit,
//         formState: { errors, isSubmitting },
//     } = useForm<TransactionInputDetails>({ defaultValues })

//     return (
        
//     )
// }