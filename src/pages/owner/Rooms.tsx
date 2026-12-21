import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react";
import RoomMasterTabView from "./RoomsView/RoomMasterTabView";
import AllotmentTabView from "./RoomsView/AllotmentTabView";
import { useNavigate } from "react-router-dom";
import DropDown, { type Option } from "@/components/common/DropDown";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

type TabKey = "master" | "allotment"

export default function RoomsView() {

  const navigate = useNavigate()
  const { buildingNames, roomStatus, allotmentStatus} = useSelector(
    (state: RootState) => state.masterData.data
  )

  const buildingNameOptions: Option[] = buildingNames.map((name) => (
    { label: name, value: name }
  ))

  const roomStatusOptions: Option[] = roomStatus.map((name) => (
    { label: name, value: name }
  ))

const allotementStatusOptions: Option[] = allotmentStatus.map((name) => (
    { label: name, value: name }
  ))

  const [roomStatusCh, setRoomStatusCh] = useState<string>("ALL")
  const [selectedBuilding, setSelectedBuilding] = useState<string>("All")
  const [allotementStatus, setAllotementStatus] = useState<string>("ALLOTTED")
  const [selectedTab, setSelectedTab] = useState<TabKey>("master")

  return (
    <Page title="Rooms View" actions={
      <div className="flex shrink-0 items-center gap-1.5">
        <Button size="sm" className="whitespace-nowrap px-2 sm:px-3"
          onClick={() => navigate("/owner/rooms/add", { replace: true })}>
          <Plus />
          Master
        </Button>
        <Button size="sm" className="whitespace-nowrap px-2 sm:px-3"
          onClick={() => navigate("/owner/rooms/allotment/add", { replace: true })}>
          <Plus />
          Allotment
        </Button>
      </div>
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
              <TabsTrigger value="master">Master Data</TabsTrigger>
              <TabsTrigger value="allotment">Allotment</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Room status only filters Master Data */}
          <div
            className={`grid w-full gap-2 md:flex md:w-auto md:justify-end ${selectedTab === "master" ? "grid-cols-2" : "grid-cols-1"
              }`}
          >
            <div className="min-w-0 md:w-48">
              <DropDown
                placeholder="Select Building"
                options={buildingNameOptions}
                value={selectedBuilding}
                onChange={(value) => setSelectedBuilding(String(value))}
                className="w-full"
              />
            </div>
            {selectedTab === "master" && (
              <div className="min-w-0 md:w-48">
                <DropDown
                  placeholder="Room Status"
                  options={roomStatusOptions}
                  value={roomStatusCh}
                  onChange={(value) => setRoomStatusCh(String(value))}
                  className="w-full"
                />
              </div>
            )}
            {selectedTab === "allotment" && (
              <div className="min-w-0 md:w-48">
                <DropDown
                  placeholder="Select allotment"
                  options={allotementStatusOptions}
                  value={allotementStatus}
                  onChange={(value) => setAllotementStatus(String(value))}
                  className="w-full"
                />
              </div>
            )}

          </div>
        </div>

        {selectedTab === "master" && (
          <RoomMasterTabView
            buildingName={selectedBuilding}
            roomStatusChoice={roomStatusCh}
          />
        )}
        {selectedTab === "allotment" && (
          <AllotmentTabView
            buildingName={selectedBuilding}
            allotementStatus={allotementStatus}
          />
        )}
      </div>
    </Page>
  )
}