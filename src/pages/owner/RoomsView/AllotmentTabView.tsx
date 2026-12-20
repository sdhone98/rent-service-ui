import DataTable from "@/components/common/DataTable"
import { allotmentDataColumns } from "@/features/rooms/allotmentDataColumns"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { AllotmentMasterDetails } from "@/types/tenant"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

interface AllotmentTabViewProps {
    buildingName: string;
    showFreeRooms: boolean;
}

export default function AllotmentTabView({
    buildingName,
    showFreeRooms
}: AllotmentTabViewProps) {
    
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [allotmentMasterData, setAllotmentMasterData] = useState<AllotmentMasterDetails[]>([])


    useEffect(() => {
        let cancelled = false

        async function load() {
            try {
                setLoading(true)

                const res = await api.get<AllotmentMasterDetails[]>("/worker/room-allotments/", {
                    params: {
                        only_occupied: showFreeRooms,
                        ...(buildingName !== "All" && {
                            build_name: buildingName.toUpperCase()
                        })
                    },
                    showLoader: false
                })

                if (!cancelled) setAllotmentMasterData(res.data)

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
            columns={allotmentDataColumns}
            data={allotmentMasterData}
            rowKey={(t) => t.id}
            pageSize={5}
            loading={loading}
            searchPlaceholder="Search by name, room no, building..."
            emptyMessage="No Allotment yet. Click “Allotment” to create one."
            onRowClick={(t) => navigate(`/owner/rooms/allotment/${t.id}`)}
        />
    )
}