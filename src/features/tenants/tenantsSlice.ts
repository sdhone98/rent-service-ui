import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { api, getErrorMessage } from "@/lib/api"
import { notifyApiError } from "@/lib/notify"
import { logout } from "@/features/auth/authSlice"
import type { TenantAllDetails } from "@/types/tenant"

interface Bucket {
  items: TenantAllDetails[]
  loaded: boolean   // fetched at least once
  loading: boolean  // request in flight
  stale: boolean    // changed elsewhere → refetch on next use
}

interface TenantsState {
  active: Bucket
  inactive: Bucket
}

const emptyBucket = (): Bucket => ({ items: [], loaded: false, loading: false, stale: false })

const initialState: TenantsState = {
  active: emptyBucket(),
  inactive: emptyBucket(),
}

export const bucketKey = (active: boolean) => (active ? "active" : "inactive")

export const fetchTenants = createAsyncThunk<
  TenantAllDetails[],
  { active: boolean; force?: boolean },
  { state: { tenants: TenantsState }; rejectValue: string }
>(
  "tenants/fetch",
  async ({ active }, { rejectWithValue }) => {
    try {
      const res = await api.get<TenantAllDetails[]>("/worker/users/", {
        params: { is_active: active },
        showLoader: false,
      })
      return res.data
    } catch (err) {
      notifyApiError(err, "Could not load tenants")
      return rejectWithValue(getErrorMessage(err, "Could not load tenants"))
    }
  },
  {
    // Skips the API call when the cached data is still fresh
    condition: ({ active, force }, { getState }) => {
      const b = getState().tenants[bucketKey(active)]
      if (b.loading) return false
      return force || !b.loaded || b.stale
    },
  }
)

const tenantsSlice = createSlice({
  name: "tenants",
  initialState,
  reducers: {
    invalidateTenants(state) {
      state.active.stale = true
      state.inactive.stale = true
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchTenants.pending, (s, a) => {
      s[bucketKey(a.meta.arg.active)].loading = true
    })
      .addCase(fetchTenants.fulfilled, (s, a) => {
        const bucket = s[bucketKey(a.meta.arg.active)]
        bucket.items = a.payload
        bucket.loaded = true
        bucket.loading = false
        bucket.stale = false
      })
      .addCase(fetchTenants.rejected, (s, a) => {
        if (a.meta.condition) return
        s[bucketKey(a.meta.arg.active)].loading = false
      })
      .addCase(logout, () => initialState)
  },
})

export const { invalidateTenants } = tenantsSlice.actions
export default tenantsSlice.reducer