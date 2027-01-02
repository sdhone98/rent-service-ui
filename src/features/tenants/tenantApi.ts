import { api } from "@/lib/api"
import type { AddressDetails, ContactDetails, DocsDetails, PasswordDetails, TenantAllDetails, TenantDashboardData, UserDetails } from "@/types/tenant"

interface TenantQueryParams {
  is_active?: boolean
}
export const getTenant = (id: number) =>
  api.get<TenantAllDetails>(`/worker/users/${id}/`, { showLoader: false })


export async function getAllTenantDetails(
  params: TenantQueryParams = {}
) {
  const res = await api.get("/worker/users/", {
    params: {
      ...params
    }
  })
  return {
    id: res.data,
    message: res.message
  }
}
// Step 1: creates the user and returns the new id
export async function createTenantUser(payload: UserDetails) {
  const res = await api.post<{ id: number }>("/worker/users/", payload)
  return { id: res.data.id, message: res.message }
}

// PATCH / PUT already return the full response, so res.message is available
export const updateTenantUser = (id: number, payload: UserDetails) =>
  api.patch(`/worker/users/${id}/`, payload)

export const resetTenantPassword = (id: number, payload: PasswordDetails) =>
  api.patch(`/worker/users/${id}/password-reset/`, payload)

export const deleteTenant = (id: number) => api.delete(`/worker/users/${id}/`)

export const saveContactDetails = (id: number, payload: ContactDetails) =>
  api.post(`/worker/users/${id}/contacts/`, payload)

export const updateContactDetails = (id: number, payload: ContactDetails) =>
  api.patch(`/worker/users/${id}/contacts/`, payload)

export const saveAddressDetails = (id: number, payload: AddressDetails) =>
  api.post(`/worker/users/${id}/addresses/`, payload)

export const updateAddressDetails = (id: number, payload: AddressDetails) =>
  api.patch(`/worker/users/${id}/addresses/`, payload)

export const saveDocDetails = (id: number, payload: DocsDetails) =>
  api.post(`/worker/users/${id}/docs/`, payload)

export const updateDocDetails = (id: number, payload: DocsDetails) =>
  api.patch(`/worker/users/${id}/docs/`, payload)

export const getTenanatDashboardData = (id: number) =>
  api.get<TenantDashboardData>(`/worker/tenanat-dashboard/${id}/`)