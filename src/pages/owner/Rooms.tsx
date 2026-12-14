import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function RoomsView() {

  const [unAllocatedRooms, setUnAllocatedRooms] = useState<boolean>(false)
  const [selectedBuilding, setSelectedBuilding] = useState<string>("Abhishek Apartment")
  const [selectedTab, setSelectedTab] = useState<string>("masterDataTab")
  return (
    <Page title="Rooms View" actions={
      <>
        <Button onClick={() => console.log("add")}>
          <Plus />
          Master
        </Button>
        <Button onClick={() => console.log("add")}>
          <Plus />
          Allotment
        </Button>
      </>
    }>
      <div className="flex h-64 justify-center rounded-lg text-muted-foreground">
        <div className="w-full h-fit flex items-center content-around gap-2">
          <Tabs defaultValue={selectedTab} value={selectedTab} onValueChange={setSelectedTab} className="w-[400px] flex-1">
            <TabsList>
              <TabsTrigger value="masterDataTab">Master Data</TabsTrigger>
              <TabsTrigger value="allotmentTab">Allotment</TabsTrigger>
            </TabsList>
          </Tabs>
          <NativeSelect
            id="building"
            value={selectedBuilding}
            onChange={(e) => setSelectedBuilding(e.target.value)}
            className="h-9 rounded-md border-input bg-transparent text-sm"
          >
            <NativeSelectOption value="">Select Building</NativeSelectOption>
            <NativeSelectOption value="Abhishek Apartment">Abhishek Apartment</NativeSelectOption>
            <NativeSelectOption value="Vaman Nivas">Vaman Nivas</NativeSelectOption>
          </NativeSelect>
          <div className="flex h-fit items-center gap-2">
            <Switch
              id="wa-same"
              size="default"
              checked={unAllocatedRooms}
              onCheckedChange={setUnAllocatedRooms}
              aria-label="Allocated"
            />
            <Label htmlFor="wa-same" className="text-sm font-medium">
              Allocated
            </Label>
          </div>
        </div>
      </div>
    </Page>
  )
}