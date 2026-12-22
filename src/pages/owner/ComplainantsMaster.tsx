import type { RootState } from "@/app/store"
import DataTable from "@/components/common/DataTable"
import DropDown, { type Option } from "@/components/common/DropDown"
import Page from "@/components/common/Page"
import { Button } from "@/components/ui/button"
import { ComplainantsColumns } from "@/features/tenants/ComplainantsColumns"
import { api } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import type { AllotmentMasterDetails, ComplainantsDetails } from "@/types/tenant"
import { Info, Loader2, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

export default function ComplainantsMaster() {

  const navigate = useNavigate()
  const [loadingRooms, setLoadingRooms] = useState(true)
  const [selectedBuilding, setSelectedBuilding] = useState<string>("All")
  const [allotmentId, setAllotmentId] = useState<number | null>(null)
  const [allotments, setAllotments] = useState<AllotmentMasterDetails[]>([])
  const [complainants, setComplainants] = useState<ComplainantsDetails[]>([])
  // The allotment whose complaints request has finished (success or error)
  const [loadedId, setLoadedId] = useState<number | null>(null)

  // True from the moment a room is selected until its complaints arrive
  const loadingComplaints = allotmentId != null && loadedId !== allotmentId

  const { buildingNames } = useSelector(
    (state: RootState) => state.masterData.data
  )

  const buildingNameOptions: Option[] = buildingNames.map((name) => (
    { label: name, value: name }
  ))
  const allotmentOptions = allotments.map((i) => ({
    label: `${i.room_details.build_name} - ${i.room_details.room_no}`,
    value: i.id
  }))

  // Load Allotments once
  useEffect(() => {
    let cancelled = false

    async function loadAllotments() {
      try {
        const res = await api.get<AllotmentMasterDetails[]>(
          `/worker/room-allotments/`,
          {
            params: { build_name: selectedBuilding },
            showLoader: false
          }
        )
        if (!cancelled) {
          setAllotments(res.data)
          if (res.data.length > 0) {
            setAllotmentId(res.data[0].id)
          }
        }
      } catch (err) {
        if (!cancelled) {
          setAllotments([])
          notifyApiError(err, "Could not load allotment data")
        }
      } finally {
        if (!cancelled) setLoadingRooms(false)
      }
    }

    loadAllotments()
    return () => { cancelled = true }
  }, [selectedBuilding])

  // Load complaints whenever the selected room changes
  useEffect(() => {
    if (allotmentId == null) {
      setComplainants([])
      setLoadedId(null)
      return
    }

    let cancelled = false
    setLoadedId(null)

    async function loadComplainants() {
      try {
        const res = await api.get<ComplainantsDetails[]>(
          `/worker/room-allotments/${allotmentId}/complainant/`,
          { showLoader: false }
        )
        if (!cancelled) setComplainants(res.data)
      } catch (err) {
        if (!cancelled) {
          setComplainants([])
          notifyApiError(err, "Could not load complainants")
        }
      } finally {
        if (!cancelled) setLoadedId(allotmentId)
      }
    }

    loadComplainants()
    return () => { cancelled = true }
  }, [allotmentId])

  // Hide the previous room's rows while the new room is loading
  const rows = loadingComplaints ? [] : complainants

  return (
    <Page title="Complainants"
      actions={
        <Button onClick={() => navigate("/owner/complainants/add")}>
          <Plus />
          Add
        </Button>
      }
    >
      <div className="flex min-w-0 flex-col gap-3">
        {allotments.length > 0 && (
          <div
            className="grid w-full gap-2 md:flex md:w-auto md:justify-end grid-cols-2"
          >
            <DropDown
              placeholder="Select Building"
              options={buildingNameOptions}
              value={selectedBuilding}
              onChange={(value) => setSelectedBuilding(String(value))}
              className="max-w-58"
            />

            <DropDown
              options={allotmentOptions}
              value={allotmentId}
              onChange={(value) => setAllotmentId(Number(value))}
              placeholder="Select Room"
              className="max-w-58"

            />

          </div>
        )}

        {loadingRooms && (
          <div role="status" className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            <Loader2 className="h-5 w-5 shrink-0 animate-spin" />
            Loading rooms. This may take a moment.
          </div>
        )}

        {!loadingRooms && allotments.length === 0 && (
          <div className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            <Info className="h-5 w-5 shrink-0" />
            No rooms found, so there are no complaints to show.
          </div>
        )}

        {allotmentId != null && (
          <DataTable
            columns={ComplainantsColumns}
            data={rows}
            rowKey={(t) => t.id}
            pageSize={10}
            loading={loadingComplaints}
            searchPlaceholder="Search by description..."
            emptyMessage="No complaints for this room yet."
            onRowClick={(t) => navigate(`/owner/complainants/${t.id}`)}
          />
        )}
      </div>
    </Page>
  )
}