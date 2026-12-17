import type { ComponentProps } from "react"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

export interface Option {
    value: number | string
    label: string
}
interface SelectFieldProps extends ComponentProps<"select"> {
    options: Option[]
    placeholder?: string
    width?: string
}

export default function DropDown({
    options,
    placeholder = "Select...",
    className
}: SelectFieldProps) {
    return (
        <Select items={options}>
            <SelectTrigger className={className}>
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel className="text-sm">{placeholder}</SelectLabel>
                    {options.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}