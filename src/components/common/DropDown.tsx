import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

interface DropDownItemProps {
    label: string
    value: string
}

interface DropDownProps {
    label: string
    data: DropDownItemProps[]
    value: string
    onChange?: (value: string) => void
    placeholder?: string
    disabled?: boolean
}

export default function DropDown({
    label,
    data,
    value,
    onChange,
    placeholder = "Select an option",
    disabled = false,
}: DropDownProps) {
    return (
        <Select
            onValueChange={(val) => {
                if (val !== null) {
                    onChange?.(val)
                }
            }}

            value={value}
            // onValueChange={onChange}
            disabled={disabled}
        >
            <SelectTrigger className="w-full max-w-48">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>{label}</SelectLabel>
                    {data.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}