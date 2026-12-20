import DataTable from "@/components/common/DataTable";
import { masterDataColumns } from "@/features/rooms/masterDataColumns";
import { api } from "@/lib/api";
import { notifyApiError } from "@/lib/notify";
import type { RoomMasterDetails } from "@/types/tenant";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface RoomMasterTabViewProps {
    buildingName: string;
    showFreeRooms: boolean;
}
export default function RoomMasterTabView({
    buildingName,
    showFreeRooms
}: RoomMasterTabViewProps) {

    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [roomsMasterData, setRoomsMasterData] = useState<RoomMasterDetails[]>([])


    useEffect(() => {
        let cancelled = false

        async function load() {
            try {
                setLoading(true)

                const res = await api.get<RoomMasterDetails[]>("/worker/room-master/", {
                    params: {
                        free_rooms: showFreeRooms,
                        ...(buildingName !== "All" && {
                            build_name: buildingName.toUpperCase()
                        })
                    },
                    showLoader: false
                })

                if (!cancelled) setRoomsMasterData(res.data)

            } catch (err) {
                if (!cancelled) notifyApiError(err, "Could not load tenants")
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        load()

        return () => {
            cancelled = true
        }
    }, [buildingName, showFreeRooms])
    return (
        <DataTable
            columns={masterDataColumns}
            data={roomsMasterData}
            rowKey={(t) => t.id}
            pageSize={8}
            loading={loading}
            searchPlaceholder="Search by name, phone, email, address..."
            emptyMessage="No tenants yet. Click “Add Tenant” to create one."
            onRowClick={(t) => navigate(`/owner/rooms/${t.id}`)}

        />
    )
}
