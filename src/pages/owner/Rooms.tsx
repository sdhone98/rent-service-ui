import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import RoomMasterTabView from "./RoomsView/RoomMasterTabView";
import AllotmentTabView from "./RoomsView/AllotmentTabView";
import { useNavigate } from "react-router-dom";
import DropDown, { type Option } from "@/components/common/DropDown";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";



export default function RoomsView() {

  const navigate = useNavigate()
  const {
    buildingNames,
    roomLayouts,
    paymentModes,
    roomStatus,
  } = useSelector((state: RootState) => state.masterData.data)

  const buildingNameOptions: Option[] = buildingNames.map((name) => (
    { label: name, value: name }
  ))


  const [unAllocatedRooms, setUnAllocatedRooms] = useState<boolean>(false)
  const [selectedBuilding, setSelectedBuilding] = useState<string>("All")
  const [selectedTab, setSelectedTab] = useState<number>(1)
  return (
    <Page title="Rooms View" actions={
      <div className="flex gap-1">
        <Button onClick={() => navigate("/owner/rooms/add", { replace: true })}>
          <Plus />
          Master
        </Button>
        <Button onClick={() => navigate("/owner/rooms/allotment/add", { replace: true })}>
          <Plus />
          Allotment
        </Button>
      </div>
    }
    >

      <div className="flex-col justify-center rounded-lg text-muted-foreground space-y-2">
        <div className="w-full h-9 flex items-center content-around">
          <Tabs defaultValue={selectedTab} value={selectedTab} onValueChange={setSelectedTab} className="w-[400px] flex-1">
            <TabsList>
              <TabsTrigger value={1}>Master Data</TabsTrigger>
              <TabsTrigger value={2}>Allotment</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex gap-4 items-center justify-center">
            <div className="flex gap-2 items-center">
              <div className="flex items-center justify-between rounded-full border gap-2 h-9 p-2 px-3">

                <Switch
                  id="wa-same"
                  size="sm"
                  checked={unAllocatedRooms}
                  onCheckedChange={setUnAllocatedRooms}
                  aria-label="Allocated"
                />
                <Label htmlFor="wa-same" className="text-sm font-medium">
                  Allocated
                </Label>
              </div>
            </div>
            <DropDown
              placeholder="Select Building"
              options={buildingNameOptions}
              value={selectedBuilding}
              onChange={(value, option) => setSelectedBuilding(String(value))}
              className="w-full min-w-58"
            />
          </div>

        </div>
        {
          selectedTab === 1 ?
            <RoomMasterTabView
              buildingName={selectedBuilding}
              showFreeRooms={unAllocatedRooms}
            /> : <AllotmentTabView
              buildingName={selectedBuilding}
              showFreeRooms={unAllocatedRooms}
            />
        }
      </div>
    </Page>
  )
}