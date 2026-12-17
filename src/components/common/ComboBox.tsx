import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox"

interface ComboBoxItemProps {
    label: string
    value: string
}

interface ComboBoxProps {
    label: string
    data: ComboBoxItemProps[]
    value: string
    onChange?: (value: string) => void
    disabled?: boolean
}


export default function ComboBox({
    label,
    data,
    value,
    onChange,
    disabled = false
}: ComboBoxProps) {

    const selectedItem = data.find(
        (item) => item.value === value
    )

    return (
        <Combobox items={data}
            onValueChange={(val) => {
                if (val !== null) {
                    onChange?.(val)
                }
            }}
            value={value}
            disabled={disabled}
        >
            <ComboboxInput
                placeholder={label}
                value={selectedItem?.label || ""} 
                />
            <ComboboxContent>
                <ComboboxEmpty>No items found.</ComboboxEmpty>
                <ComboboxList>
                    {(item) => (
                        <ComboboxItem key={item.value} value={item.value}>
                            {item.label}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    )
}
