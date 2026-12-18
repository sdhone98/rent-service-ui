import Page from "@/components/common/Page";
import { api } from "@/lib/api";
import { notify, notifyApiError } from "@/lib/notify";
import type { AllotmentMasterDetails } from "@/types/tenant";
import type { TransactionInputDetails } from "@/types/transactions";
import { useEffect, useMemo, useState } from "react";
import type { Option } from "@/components/common/DropDown"
import FormField from "@/components/common/FormField";
import StepActions from "@/components/common/StepActions";
import { DatePicker } from "@/components/common/DatePicker";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import DropDown from "@/components/common/DropDown";
import { saveTransactionDetails } from "@/features/owner/ownerApi";
import { useNavigate } from "react-router-dom";
import { Textarea } from "@/components/ui/textarea";


const paymentMode = ["CASH", "CHEQUE", "UPI", "IMPS/NEFT"]

export default function CreateTransactionView() {
    const navigate = useNavigate()


    const [allotedRooms, setAllotedRooms] = useState<AllotmentMasterDetails[]>([])
    const [allotmentId, setAllotmentId] = useState<number | null>(null)


    useEffect(() => {
        let cancelled = false
        api
            .get<AllotmentMasterDetails[]>("/worker/room-allotments/", {
                params: {
                    only_occupied: true
                },
                showLoader: false
            })
            .then((res) => {
                if (!cancelled) setAllotedRooms(res.data)
            })
            .catch((err) => {
                if (!cancelled) notifyApiError(err, "Could not load alloted rooms")
            })

        return () => {
            cancelled = true
        }
    }, [])

    const allotmentRoomOptions: Option[] = useMemo(
        () => allotedRooms.map((r) => ({ value: r.id, label: `${r.room_details.build_name} - ${r.room_details.room_no}` })),
        [allotedRooms]
    )
    const {
        register,
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<TransactionInputDetails>({
        defaultValues: {
            is_rent: false,
        },
    })

    const saveDetails = async (values: TransactionInputDetails) => {
        try {
            if (allotmentId) {
                await saveTransactionDetails(allotmentId, values)
                notify.success("Transaction created.")
                navigate("/owner/rooms", { replace: true })
            } else {
                notify.warning("Please select alloted room first.!")
            }
        } catch (err) {
            notifyApiError(err, "Could not save allotment details")
        }
    }

    return (
        <Page title="Create Transaction">
            <div className="max-w-2xl rounded-lg border p-6">

                <form onSubmit={handleSubmit(saveDetails)} className="space-y-4">                    <Label className="mb-2">
                    Alloted Room
                </Label>
                    <DropDown
                        id="allotmentId"
                        options={allotmentRoomOptions}
                        value={allotmentId}
                        onChange={(value) => setAllotmentId(value ? Number(value) : null)}
                        placeholder="Room"
                    />

                    <FormField label="Amount" htmlFor="amount" error={errors.amount?.message}>
                        <Input id="amount" type="number" {...register("amount", {
                            required: "Amount is required",
                            valueAsNumber: true,
                            min: {
                                value: 0.01,
                                message: "Amount must be greater than zero",
                            },
                        })} />
                    </FormField>

                    <FormField label="Payment Mode" htmlFor="payment_mode" error={errors.payment_mode?.message}>
                        <Controller
                            name="payment_mode"
                            control={control}
                            rules={{ required: "Payment mode is required" }}
                            render={({ field }) => (
                                <DropDown
                                    id="room"
                                    options={paymentMode.map((p) => ({
                                        label: p, value: p
                                    }))}
                                    value={field.value ?? null}
                                    onChange={field.onChange}
                                    placeholder="Select payment mode"
                                />
                            )}
                        />
                    </FormField>

                    <Controller
                        key="is_rent"
                        name="is_rent"
                        control={control}
                        render={({ field }) => (
                            <div className="flex items-center justify-between rounded-full border p-3 gap-2 h-9">
                                <Label htmlFor="is_rent">turn on for Rent payment</Label>
                                <Switch
                                    id="is_rent"
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                            </div>
                        )}
                    />

                    <FormField label="Payment Date" htmlFor="payment_ts" error={errors.payment_ts?.message}>
                        <Controller
                            name="payment_ts"
                            control={control}
                            rules={{ required: "Payment date is required" }}
                            render={({ field }) => (
                                <DatePicker
                                    id="start_date"
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="Select start date"
                                />
                            )}
                        />
                    </FormField>
                    <FormField label="Comment" htmlFor="comment" error={errors.comment?.message}>
                        <Textarea
                            id="comment"
                            rows={4}
                            placeholder="comment"
                            {...register("comment")}
                        />
                    </FormField>
                    <StepActions loading={isSubmitting} />

                </form>
            </div>

        </Page>
    )

}