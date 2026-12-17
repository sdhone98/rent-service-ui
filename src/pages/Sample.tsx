import Page from "@/components/common/Page";
import { Button } from "@/components/ui/button";
import type { TenantAllDetails } from "@/types/tenant";
import { Plus } from "lucide-react";
import { useState } from "react";




export default function Sample() {
  const tempData = [
    {
      "id": 1,
      "username": "sagar100",
      "name": "Sagar Ganesh Dhone",
      "role": "TENANT",
      "contact": {
        "id": 1,
        "person": 1,
        "email": "saraswatidhone76@gmail.com",
        "phn_no": "9876543292",
        "alt_phn_no": "9876543293",
        "wa_no": "8876543292"
      },
      "address": {
        "id": 9,
        "person": 1,
        "old_add": "Howrha, Kolkata",
        "st": "WEST BENGAL",
        "dt": "Howrah",
        "ct": "Howrha",
        "pn_code": "711101",
        "ts": "2026-12-09T02:58:47.801122+05:30"
      },
      "ts": "2026-12-09T01:23:10.651007+05:30"
    },
    {
      "id": 2,
      "username": "sagar101",
      "name": "Sagar Ganesh Dhone",
      "role": "TENANT",
      "contact": {
        "id": 2,
        "person": 2,
        "email": "sdhone98@gmail.com",
        "phn_no": "9988776655",
        "alt_phn_no": "9876543293",
        "wa_no": "9876243295"
      },
      "address": {
        "id": 7,
        "person": 2,
        "old_add": "Kalyan West, Maharashtra",
        "st": "MAHARASHTRA",
        "dt": "Mumbai Suburban",
        "ct": "Kalyan",
        "pn_code": "400102",
        "ts": "2026-12-09T02:46:58.355319+05:30"
      },
      "ts": "2026-12-09T01:23:13.791754+05:30"
    },
    {
      "id": 3,
      "username": "sagar102",
      "name": "Sagar Ganesh Dhone",
      "role": "TENANT",
      "contact": null,
      "address": {
        "id": 8,
        "person": 3,
        "old_add": "Kalyan West, Maharashtra",
        "st": "TELANGANA",
        "dt": "Hyderabad",
        "ct": "Charminar",
        "pn_code": "500002",
        "ts": "2026-12-09T02:47:27.079558+05:30"
      },
      "ts": "2026-12-09T01:23:18.068622+05:30"
    },
    {
      "id": 4,
      "username": "sagar103",
      "name": "Sagar Ganesh Dhone",
      "role": "TENANT",
      "contact": {
        "id": 5,
        "person": 4,
        "email": "sagar104@gmail.com",
        "phn_no": "9988747655",
        "alt_phn_no": "9928747655",
        "wa_no": "9988747655"
      },
      "address": {
        "id": 5,
        "person": 4,
        "old_add": "Kalyan West, Maharashtra",
        "st": "MAHARASHTRA",
        "dt": "Thane",
        "ct": "Kalyan",
        "pn_code": "421301",
        "ts": "2026-12-09T02:45:10.675237+05:30"
      },
      "ts": "2026-12-09T01:23:20.946336+05:30"
    },
    {
      "id": 14,
      "username": "sagardhone8253",
      "name": "Sagar Ganesh Dhone",
      "role": "OWNER",
      "contact": null,
      "address": null,
      "ts": "2026-12-12T00:44:23.188565+05:30"
    },
    {
      "id": 16,
      "username": "sagardhone5461",
      "name": "Sagar Ganesh Dhone",
      "role": "TENANT",
      "contact": null,
      "address": null,
      "ts": "2026-12-12T00:50:22.828348+05:30"
    },
    {
      "id": 34,
      "username": "dev",
      "name": "devpaul2310 Dev Paul",
      "role": "TENANT",
      "contact": null,
      "address": null,
      "ts": "2026-12-12T20:58:47.579449+05:30"
    },
    {
      "id": 35,
      "username": "wilsondebu6676",
      "name": "Wilson Paul Debu",
      "role": "TENANT",
      "contact": null,
      "address": null,
      "ts": "2026-12-14T15:03:57.788514+05:30"
    },
    {
      "id": 36,
      "username": "dwaddawdawd2905",
      "name": "dwad dawdwa dawdawd",
      "role": "TENANT",
      "contact": null,
      "address": null,
      "ts": "2026-12-14T15:13:58.055823+05:30"
    },
    {
      "id": 37,
      "username": "dwadwdfsefesf1891",
      "name": "dwadwd esfesf fsefesf",
      "role": "TENANT",
      "contact": null,
      "address": null,
      "ts": "2026-12-14T15:24:13.146903+05:30"
    },
    {
      "id": 38,
      "username": "bgdfbrdjtfjf9038",
      "name": "bgdfbrd grdgrdg jtfjf",
      "role": "TENANT",
      "contact": {
        "id": 6,
        "person": 38,
        "email": "sdhone99998@gmail.com",
        "phn_no": "9819549173",
        "alt_phn_no": "",
        "wa_no": "9819549173"
      },
      "address": {
        "id": 11,
        "person": 38,
        "old_add": "Test Old address",
        "st": "MAHARASHTRA",
        "dt": "Thane",
        "ct": "Kalyan",
        "pn_code": "421306",
        "ts": "2026-12-14T19:41:39.967225+05:30"
      },
      "ts": "2026-12-14T19:40:55.926550+05:30"
    },
    {
      "id": 39,
      "username": "dawdhtdhtd5674",
      "name": "dawd fsef htdhtd",
      "role": "TENANT",
      "contact": {
        "id": 7,
        "person": 39,
        "email": "sdhofsefene98@gmail.com",
        "phn_no": "9819249173",
        "alt_phn_no": "",
        "wa_no": "9819249174"
      },
      "address": {
        "id": 12,
        "person": 39,
        "old_add": "Test Old address",
        "st": "MAHARASHTRA",
        "dt": "Thane",
        "ct": "Kalyan",
        "pn_code": "421306",
        "ts": "2026-12-14T19:53:46.432659+05:30"
      },
      "ts": "2026-12-14T19:52:16.221299+05:30"
    },
    {
      "id": 40,
      "username": "gsrgdrtghrg3360",
      "name": "gsrg fsef drtghrg",
      "role": "TENANT",
      "contact": null,
      "address": null,
      "ts": "2026-12-14T20:02:21.660477+05:30"
    },
    {
      "id": 41,
      "username": "jygjkgyukgyk5074",
      "name": "jygj jgyjgy kgyukgyk",
      "role": "TENANT",
      "contact": {
        "id": 8,
        "person": 41,
        "email": "sdhonfefse98@gmail.com",
        "phn_no": "9819549176",
        "alt_phn_no": "",
        "wa_no": "9819549176"
      },
      "address": {
        "id": 13,
        "person": 41,
        "old_add": "Test Old address",
        "st": "MAHARASHTRA",
        "dt": "Mumbai",
        "ct": "Kalyan",
        "pn_code": "400001",
        "ts": "2026-12-14T20:04:38.245108+05:30"
      },
      "ts": "2026-12-14T20:03:57.763498+05:30"
    },
    {
      "id": 42,
      "username": "tejpal8306",
      "name": "",
      "role": "TENANT",
      "contact": {
        "id": 9,
        "person": 42,
        "email": "sdhonefsefsef98@gmail.com",
        "phn_no": "9819589173",
        "alt_phn_no": "9819989173",
        "wa_no": "9819589173"
      },
      "address": {
        "id": 14,
        "person": 42,
        "old_add": "Test Old address",
        "st": "MAHARASHTRA",
        "dt": "Mumbai",
        "ct": "Kalyan",
        "pn_code": "400002",
        "ts": "2026-12-14T21:41:08.476881+05:30"
      },
      "ts": "2026-12-14T21:40:27.332032+05:30"
    },
    {
      "id": 43,
      "username": "dfawdwaddawdwadwad9294",
      "name": "",
      "role": "TENANT",
      "contact": {
        "id": 10,
        "person": 43,
        "email": "sdhdawdawdone98@gmail.com",
        "phn_no": "9819289173",
        "alt_phn_no": "",
        "wa_no": "9819289173"
      },
      "address": {
        "id": 15,
        "person": 43,
        "old_add": "Test Old address awDawdwad",
        "st": "MAHARASHTRA",
        "dt": "Mumbai",
        "ct": "Kalyan",
        "pn_code": "400001",
        "ts": "2026-12-15T00:49:29.887303+05:30"
      },
      "ts": "2026-12-15T00:49:08.722865+05:30"
    }
  ]
  const [user, setUser] = useState<TenantAllDetails | null>(null)
  return (
    <Page title="Sample View" actions={
      <Button onClick={() => console.log("add")}>
        <Plus />
        Create
      </Button>
    }>
      <div className="flex h-64 items-center justify-center rounded-lg text-muted-foreground">
        Content goes here
      </div>
      {/* <UserList
        selectedUser={user?.id ?? 0}
        data={tempData}
        onClick={(selectedUser) => setUser(selectedUser)}
      /> */}
    </Page>
  )
}
