import type { RootState } from "@/app/store"
import DropDown, { type Option } from "@/components/common/DropDown"
import Page from "@/components/common/Page"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus } from "lucide-react"
import { useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import ReceiptsTabView from "./TransactionView/ReciptsTabView"
import RoomsTabView from "./TransactionView/RoomsTabView"

type TabKey = "receipts" | "rooms"

export default function TransactionsView() {
  const navigate = useNavigate()
  const [selectedTab, setSelectedTab] = useState<TabKey>("receipts")
  const [selectedBuilding, setSelectedBuilding] = useState<string>("All")

  const { buildingNames } = useSelector(
    (state: RootState) => state.masterData.data
  )

  const buildingNameOptions: Option[] = buildingNames.map((name) => ({
    label: name,
    value: name,
  }))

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
      <div className="flex flex-col space-y-2">
        <div className="flex h-9 w-full items-center justify-between">
          <Tabs
            value={selectedTab}
            onValueChange={(v) => setSelectedTab(v as TabKey)}
          >
            <TabsList>
              <TabsTrigger value="receipts">Receipts</TabsTrigger>
              <TabsTrigger value="rooms">Rooms</TabsTrigger>
            </TabsList>
          </Tabs>

          {selectedTab === "receipts" && (
            <DropDown
              placeholder="Select Building"
              options={buildingNameOptions}
              value={selectedBuilding}
              onChange={(value) => setSelectedBuilding(String(value))}
              className="max-w-48"
            />
          )}
        </div>

        {selectedTab === "receipts" && (
          <ReceiptsTabView selectedBuilding={selectedBuilding} />
        )}
        {selectedTab === "rooms" && <RoomsTabView />}
      </div>
    </Page>
  )
}