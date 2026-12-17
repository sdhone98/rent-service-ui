import type { Column } from "@/components/common/DataTable";
import { Checkbox } from "@/components/ui/checkbox";
import type { AllotmentMasterDetails } from "@/types/tenant";
const dash = <span className="text-muted-foreground">—</span>

export const allotmentDataColumns: Column<AllotmentMasterDetails>[] = [
    {
        header: "Room | Building",
        searchText: (t) => `${t.room_details.room_no} ${t.room_details?.build_name}`,
        cell: (t) => (
            t.room_details.room_no || t.room_details?.build_name ? (
                <div>
                    <div className="font-medium">{t.room_details?.build_name} - {t.room_details.room_no}</div>
                </div>
            ) : dash
        ),
    },
    {
        header: "Tenant",
        searchText: (t) => `${t.person_details?.name}`,
        cell: (t) => (
            t.person_details?.name ? (
                <div className="font-medium">{t.person_details?.name}</div>
            ) : dash
        ),
    },
    {
        header: "Start | End Date",
        searchText: (t) => `${t.start_date} ${t.end_date}`,
        cell: (t) => (
            t.start_date || t.end_date ? (
                <div>
                    <div className="font-medium">{t.start_date} <span className="font-bold"> - </span> {t.end_date}</div>
                </div>
            ) : dash
        ),
    },
    {
        header: "Actual End Date",
        searchText: (t) => `${t.actual_end_date}`,
        cell: (t) => (
            t.actual_end_date ? (
                <div className="font-medium">{t.actual_end_date}</div>
            ) : dash
        ),
    },
    {
        header: "Extra",
        cell: (t) => (
            t.allotment_extra?.agg_available ||
                t.allotment_extra?.is_painted ||
                t.allotment_extra?.is_water_tank ||
                t.allotment_extra?.is_grill ||
                t.allotment_extra?.is_ele_bill_clear ?
                (
                    <div>
                        <div className="flex jutify-center items-center gap-2 font-medium"><Checkbox checked={t.allotment_extra?.agg_available} /> Aggrement </div>
                        <div className="flex jutify-center items-center gap-2 font-medium"><Checkbox checked={t.allotment_extra?.is_painted} /> Paint </div>
                        <div className="flex jutify-center items-center gap-2 font-medium"><Checkbox checked={t.allotment_extra?.is_water_tank} /> Water Tank </div>
                        <div className="flex jutify-center items-center gap-2 font-medium"><Checkbox checked={t.allotment_extra?.is_grill} /> Seafty Grill </div>
                        <div className="flex jutify-center items-center gap-2 font-medium"><Checkbox checked={t.allotment_extra?.is_ele_bill_clear} /> Ele. Bill Nill. </div>
                    </div>
                ) : dash
        ),
    },
    {
        header: "Rental Details",
        cell: (t) => (
            t.rental_detail?.deposit ||
                t.rental_detail?.rent ||
                t.rental_detail?.maintenance ||
                t.rental_detail?.total_rent ?
                (
                    <div>
                        <div className="font-medium">Deposit : <b>{t.rental_detail?.deposit}</b></div>
                        <div className="font-medium">Rent : <b>{t.rental_detail?.rent}</b></div>
                        <div className="font-medium">Maintenance : <b>{t.rental_detail?.maintenance}</b></div>
                        <div className="font-medium">Total : <b>{t.rental_detail?.total_rent}</b></div>
                    </div>
                ) : dash
        ),
    },
]