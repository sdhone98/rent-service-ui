import { cn } from "cn"
import type { ComponentProps } from "react"

export interface Option {
    value: number | string
    label: string
}
interface SelectFieldProps extends ComponentProps<"select"> {
    options: Option[]
    placeholder?: string
}

export default function DropDown({
    options,
    placeholder = "Select...",
    className,
    ...props
}: SelectFieldProps) {
    return (
        <select
            className={cn(
                "h-9 w-full rounded-md border border-input bg-background px-3 text-sm outline-none",
                "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                "disabled:cursor-not-allowed disabled:opacity-50",
                className
            )}
            {...props}
        >
            <option value="">{placeholder}</option>
            {options.map((o) => (
                <option key={o.value} value={o.value}>
                    {o.label}
                </option>
            ))}
        </select>
    )
}