import { api } from "@/lib/api";
import type { RoomAllotmentInputDetails } from "@/types/tenant";

export async function createAllotment(id: number, payload: RoomAllotmentInputDetails) {
    const res = await api.post<{ id: number }>(`/worker/room-master/${id}/room-allotments/`, payload)
    return { id: res.data.id, message: res.message }
}