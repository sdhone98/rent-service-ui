import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { cn } from "cn"

export interface Option {
    value: number | string
    label: string
}

type OptionValue = number | string | null

interface DropDownProps {
    options: Option[]
    value?: OptionValue                                   // controlled value
    defaultValue?: OptionValue                            // uncontrolled initial value
    onChange?: (value: OptionValue, option?: Option) => void   // fires when selection changes
    onItemClick?: (option: Option) => void                // fires when an item is clicked (even the same one)
    placeholder?: string
    showGroupLabel?: boolean
    id?: string
    name?: string
    disabled?: boolean
    className?: string
}

export default function DropDown({
    options,
    value,
    defaultValue,
    onChange,
    onItemClick,
    placeholder = "Select...",
    showGroupLabel = false,
    id,
    name,
    disabled,
    className,
}: DropDownProps) {
    // Only pass `value` when the parent controls it, otherwise Select stays uncontrolled
    const valueProps = value !== undefined ? { value } : { defaultValue: defaultValue ?? null }

    return (
        <Select<OptionValue>
            items={options}
            name={name}
            disabled={disabled}
            {...valueProps}
            onValueChange={(v) => {
                const picked = options.find((o) => o.value === v)
                onChange?.((v as OptionValue) ?? null, picked)
            }}
        >
            <SelectTrigger id={id} className={cn("w-full", className)}>
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent>
                <SelectGroup>
                    {showGroupLabel && <SelectLabel className="text-sm">{placeholder}</SelectLabel>}
                    {options.map((item) => (
                        <SelectItem
                            key={item.value}
                            value={item.value}
                            onClick={() => onItemClick?.(item)}
                        >
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}