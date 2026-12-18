import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import Page from "@/components/common/Page"
import Stepper from "@/components/common/Stepper"
import type { Option } from "@/components/common/DropDown"
import { api } from "@/lib/api"
import { notify, notifyApiError } from "@/lib/notify"
import type {
  AllotmentDetails,
  AllotmentExtraDetails,
  RentalDetails,
  Room,
} from "@/types/allotment"
import { createAllotment, saveExtraDetails, saveRentalDetails, updateAllotment } from "@/features/owner/ownerApi"
import AllotmentDetailsStep from "@/components/owner/RoomAllotment/RoomAllotmentDetailsStep"
import AllotmentExtraDetailsStep from "@/components/owner/RoomAllotment/AllotmentExtraDetailsStep"
import RentalDetailsStep from "@/components/owner/RoomAllotment/RentalDetailsStep"
import { fetchTenants } from "@/features/tenants/tenantsSlice"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "@/app/store"

const steps = ["Allotment", "Room condition", "Rent details"]
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

export default function AddAllotment() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [step, setStep] = useState(0)
  const [allotmentId, setAllotmentId] = useState<number | null>(null)

  // Drafts so "Back" keeps what was typed
  const [details, setDetails] = useState<Partial<AllotmentDetails>>({
    start_date: new Date().toLocaleDateString("en-CA"),   // today as YYYY-MM-DD
  })
  const [extra, setExtra] = useState<Partial<AllotmentExtraDetails>>({})
  const [rental, setRental] = useState<Partial<RentalDetails>>({})

  // ── Dropdown data ──────────────────────────────────────
  const [rooms, setRooms] = useState<Room[]>([])
  const [roomsLoading, setRoomsLoading] = useState(true)

  // Tenants come from the Redux cache (no extra call if the list was already opened)
  const tenants = useAppSelector((s) => s.tenants.active)

  useEffect(() => {
    dispatch(fetchTenants({ active: true }))
  }, [dispatch])

useEffect(() => {
    let cancelled = false
    api
        .get<Room[]>("/worker/room-master/", {
            params: {
                room_status: "UN-OCCUPIED"
            },
            showLoader: false
        })
        .then((res) => {
            if (!cancelled) setRooms(res.data)
        })
        .catch((err) => {
            if (!cancelled) notifyApiError(err, "Could not load rooms")
        })
        .finally(() => {
            if (!cancelled) setRoomsLoading(false)
        })

    return () => {
        cancelled = true
    }
}, [])

  const roomOptions: Option[] = useMemo(
    () => rooms.map((r) => ({ value: r.id, label: `${r.build_name} - ${r.room_no}` })),
    [rooms]
  )
  const personOptions: Option[] = useMemo(
    () => tenants.items.map((t) => ({ value: t.id, label: `${t.name} (@${t.username})` })),
    [tenants.items]
  )

  // ── Step handlers ──────────────────────────────────────
  const saveDetails = async (values: AllotmentDetails) => {
    try {
      if (allotmentId) {
        const res = await updateAllotment(allotmentId, values)
        notify.success(res.message ?? "Allotment updated")
      } else {
        const { id, message } = await createAllotment(values.room, values)
        setAllotmentId(id)
        notify.success(message ?? "Allotment created")
      }
      setDetails(values)
      setStep(1)
    } catch (err) {
      notifyApiError(err, "Could not save allotment details")
    }
  }

  const saveExtra = async (values: AllotmentExtraDetails) => {
    if (!allotmentId) return
    try {
      const res = await saveExtraDetails(allotmentId, values)
      notify.success(res.message ?? "Room details saved")
      setExtra(values)
      setStep(2)
    } catch (err) {
      notifyApiError(err, "Could not save room details")
    }
  }

  const saveRental = async (values: RentalDetails) => {
    if (!allotmentId) return
    try {
      const res = await saveRentalDetails(allotmentId, values)
      notify.success(res.message ?? "Room allotted")
      setRental(values)
      navigate("/owner/rooms", { replace: true })
    } catch (err) {
      notifyApiError(err, "Could not save rental details")
    }
  }

  const goBack = () => setStep((s) => s - 1)

  return (
    <Page title="Allotment Room">
      <Stepper steps={steps} current={step} className="mb-8" />

      <div className="max-w-2xl rounded-lg border p-6">
        {step === 0 && (
          <AllotmentDetailsStep
            defaultValues={details}
            rooms={roomOptions}
            persons={personOptions}
            optionsLoading={roomsLoading || (tenants.loading && !tenants.loaded)}
            onSubmit={saveDetails}
          />
        )}

        {step === 1 && (
          <AllotmentExtraDetailsStep defaultValues={extra} onSubmit={saveExtra} onBack={goBack} />
        )}

        {step === 2 && (
          <RentalDetailsStep
            defaultValues={rental}
            onSubmit={saveRental}
            onBack={goBack}
            submitLabel="Finish"
          />
        )}
      </div>
    </Page>
  )
}