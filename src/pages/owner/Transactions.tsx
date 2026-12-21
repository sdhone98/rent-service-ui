import type { RootState } from "@/app/store"
import DropDown, { type Option } from "@/components/common/DropDown"
import Page from "@/components/common/Page"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus } from "lucide-react"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import ReceiptsTabView from "./TransactionView/ReciptsTabView"
import RoomsTabView from "./TransactionView/RoomsTabView"
import type { AllotmentMasterDetails } from "@/types/tenant"
import { notifyApiError } from "@/lib/notify"
import { api } from "@/lib/api"

type TabKey = "receipts" | "rooms"

export default function TransactionsView() {
  const navigate = useNavigate()
  const [selectedTab, setSelectedTab] = useState<TabKey>("receipts")
  const [selectedBuilding, setSelectedBuilding] = useState<string>("All")
  const [allotmentId, setAllotmentId] = useState<number | null>(null)
  const [allotments, setAllotments] = useState<AllotmentMasterDetails[]>([])

  const { buildingNames } = useSelector(
    (state: RootState) => state.masterData.data
  )

  const buildingNameOptions: Option[] = buildingNames.map((name) => ({
    label: name,
    value: name,
  }))

  const allotmentOptions: Option[] = allotments.map((i) => ({
    label: `${i.room_details.build_name} - ${i.room_details.room_no}`,
    value: i.id,
  }))

  // Load rooms whenever the building changes
  useEffect(() => {
    let cancelled = false

    async function loadAllotments() {
      try {
        const res = await api.get<AllotmentMasterDetails[]>(
          `/worker/room-allotments/`,
          {
            params: { only_occupied: true, build_name: selectedBuilding },
            showLoader: false,
          }
        )
        if (!cancelled) setAllotments(res.data)
      } catch (err) {
        if (!cancelled) notifyApiError(err, "Could not load rooms")
      }
    }

    loadAllotments()
    return () => { cancelled = true }
  }, [selectedBuilding])

  return (
    <Page
      title="Transactions View"
      actions={
        <Button onClick={() => navigate("/owner/transactions/add")}>
          <Plus />
          Create
        </Button>
      }
    >
      <div className="flex min-w-0 flex-col gap-3">
        {/* Stacked on phones, one row from md up */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <Tabs
            value={selectedTab}
            onValueChange={(v) => setSelectedTab(v as TabKey)}
            className="w-full md:w-auto"
          >
            <TabsList className="grid w-full grid-cols-2 md:inline-flex md:w-auto">
              <TabsTrigger value="receipts">Receipts</TabsTrigger>
              <TabsTrigger value="rooms">Rooms</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Rooms tab: two equal columns. Receipts tab: one full-width dropdown */}
          <div
            className={`grid w-full gap-2 md:flex md:w-auto md:justify-end ${
              selectedTab === "rooms" ? "grid-cols-2" : "grid-cols-1"
            }`}
          >
            <div className="min-w-0 md:w-48">
              <DropDown
                placeholder="Select Building"
                options={buildingNameOptions}
                value={selectedBuilding}
                onChange={(value) => {
                  setSelectedBuilding(String(value))
                  setAllotmentId(null) // room may not belong to new building
                }}
                className="w-full"
              />
            </div>
            {selectedTab === "rooms" && (
              <div className="min-w-0 md:w-60">
                <DropDown
                  placeholder="Select Room"
                  options={allotmentOptions}
                  value={allotmentId ?? undefined}
                  onChange={(value) => setAllotmentId(Number(value))}
                  className="w-full"
                />
              </div>
            )}
          </div>
        </div>

        {selectedTab === "receipts" && (
          <ReceiptsTabView selectedBuilding={selectedBuilding} />
        )}
        {selectedTab === "rooms" && <RoomsTabView allotmentId={allotmentId} />}
      </div>
    </Page>
  )
}