import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useState } from "react";

export default function RoomsView() {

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
        <div className="w-full flex content-around gap-2">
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

          {/* <div className="h-fit justify-self-end gap-2">
          </div> */}
        </div>
      </div>
    </Page>
  )
}