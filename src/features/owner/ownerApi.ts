import { api } from "@/lib/api";
import type { AllotmentDetails, AllotmentExtraDetails, RentalDetails } from "@/types/allotment";
import type { ComplaintInputDetails } from "@/types/complaint";
import type { MeterInputDetails, RoomMasterInputDetails } from "@/types/roomMaster";
import type { AllotmentMasterDetails, ComplainantsDetails, RoomAllotmentInputDetails, RoomMasterDetails } from "@/types/tenant";
import type { TransactionInputDetails } from "@/types/transactions";


export const getRoomMaster = (id: number) =>
    api.get<RoomMasterDetails>(`/worker/room-master/${id}/`, { showLoader: false })


export async function createRoomMaster(payload: RoomMasterInputDetails) {
    const res = await api.post("worker/room-master/", payload)
    return { id: res.data.id, message: res.message }
}


export const updateRoomMaster = (id: number, v: RoomMasterInputDetails) =>
    api.patch<RoomMasterDetails>(`/worker/room-master/${id}/`, v, { showLoader: false })

export const deleteRoomMaster = (id: number) =>
    api.delete<RoomMasterDetails>(`/worker/room-master/${id}/`, { showLoader: false })

export const createRoomMeter = (id: number, payload: MeterInputDetails) =>
    api.post(`/worker/room-master/${id}/meter-details/`, payload)

export const updateRoomMeter = (id: number, payload: MeterInputDetails) =>
    api.patch(`/worker/room-master/${id}/meter-details/`, payload)


export const getAllotment = (id: number) =>
    api.get<AllotmentMasterDetails>(`/worker/room-master/room-allotments/${id}/`, { showLoader: false })


export async function createAllotment(id: number, payload: RoomAllotmentInputDetails) {
    const res = await api.post<{ id: number }>(`/worker/room-master/${id}/room-allotments/`, payload)
    return { id: res.data.id, message: res.message }
}
// If the owner goes back to step 1 and edits, update instead of creating a duplicate
export const updateAllotment = (id: number, payload: AllotmentDetails) =>
    api.patch(`/worker/room-master/room-allotments/${id}/`, payload)

export const deAllotment = (id: number) =>
    api.patch<AllotmentMasterDetails>(`/worker/room-master/room-de-allotments/${id}/`, { showLoader: false })

// Steps 2 and 3 save against the id from step 1
export const saveExtraDetails = (id: number, payload: AllotmentExtraDetails) =>
    api.post(`/worker/room-master/room-allotments/${id}/extra/`, payload)

export const updateExtraDetails = (id: number, payload: AllotmentExtraDetails) =>
    api.patch(`/worker/room-master/room-allotments/extra/${id}/`, payload)

export const saveRentalDetails = (id: number, payload: RentalDetails) =>
    api.post(`/worker/room-master/room-allotments/${id}/rental-details/`, payload)


export const updateRentalDetails = (id: number, payload: RentalDetails) =>
    api.patch(`/worker/room-master/room-allotments/rental-details/${id}/`, payload)

export const saveTransactionDetails = (id: number, payload: TransactionInputDetails) =>
    api.post(`/worker/room-master/room-allotments/${id}/transaction/`, payload)


export const getComplaintDetails = (id: number) =>
    api.get<ComplainantsDetails>(`/worker/complainant/${id}/`)

export const saveComplaintDetails = (id: number, payload: ComplaintInputDetails) =>
    api.post(`/worker/room-allotments/${id}/complainant/`, payload)

export const updateComplaintDetails = (id: number, payload: ComplaintInputDetails) =>
    api.patch(`/worker/complainant/${id}/`, payload)