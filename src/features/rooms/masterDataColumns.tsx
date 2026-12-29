import type { Column } from "@/components/common/DataTable";
import type { RoomMasterDetails } from "@/types/tenant";
const dash = <span className="text-muted-foreground">—</span>
export const masterDataColumns: Column<RoomMasterDetails>[] = [
    {
        header: "Room No",
        searchText: (t) => `${t.room_no}`,
        cell: (t) => (
            t.room_no ? (
                <div className="font-medium">{t.room_no}</div>
            ) : dash
        ),
    }, {
        header: "Building Name",
        searchText: (t) => `${t.build_name}`,
        cell: (t) => (
            t.build_name ? (
                <div className="font-medium">{t.build_name}</div>
            ) : dash
        ),
    }, {
        header: "Old Address",
        searchText: (t) => `${t.add}`,
        className: "min-w-56",
        cell: (t) => (
            t.add ? (
                <div className="font-medium">{t.add}</div>
            ) : dash
        ),
    }, {
        header: "Area",
        searchText: (t) => `${t.area}${t.layout}`,
        cell: (t) => (
            t.area || t.layout ? (
                <div>
                    <div className="font-medium">{t.area}</div>
                    <div className="font-medium">{t.layout}</div>
                </div>
            ) : dash

        ),
    }, {
        header: "Floor No",
        searchText: (t) => `${t.flr_no}`,
        cell: (t) => (
            t.flr_no ? (
                <div className="font-medium">{t.flr_no}</div>
            ) : dash
        ),
    },

]