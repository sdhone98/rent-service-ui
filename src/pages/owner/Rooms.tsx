import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import RoomMasterTabView from "./RoomsView/RoomMasterTabView";
import AllotmentTabView from "./RoomsView/AllotmentTabView";
import { useNavigate } from "react-router-dom";

export default function RoomsView() {

  const navigate = useNavigate()

  const [unAllocatedRooms, setUnAllocatedRooms] = useState<boolean>(false)
  const [selectedBuilding, setSelectedBuilding] = useState<string>("All")
  const [selectedTab, setSelectedTab] = useState<number>(1)
  return (
    <Page title="Rooms View" actions={
      <div className="flex gap-1">
        <Button onClick={() => navigate("/owner/rooms/temp/add", { replace: true })}>
          <Plus />
          Master
        </Button>
        <Button onClick={() => console.log("add")}>
          <Plus />
          Allotment
        </Button>
      </div>
    }>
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
              <Label htmlFor="wa-same" className="text-sm font-medium">
                Allocated
              </Label>
              <Switch
                id="wa-same"
                size="default"
                checked={unAllocatedRooms}
                onCheckedChange={setUnAllocatedRooms}
                aria-label="Allocated"
              />
            </div>
            <NativeSelect
              id="building"
              value={selectedBuilding}
              onChange={(e) => setSelectedBuilding(e.target.value)}
              className="h-9 rounded-md border-input bg-transparent text-sm"
            >
              <NativeSelectOption value="">Select Building</NativeSelectOption>
              <NativeSelectOption value="All">All</NativeSelectOption>
              <NativeSelectOption value="Abhishek Apartment">Abhishek Apartment</NativeSelectOption>
              <NativeSelectOption value="Vaman Nivas">Vaman Nivas</NativeSelectOption>
            </NativeSelect>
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