
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { api, getErrorMessage } from "@/lib/api"
import { logout } from "@/features/auth/authSlice"

// Master Data Interface
export interface MasterData {
    buildingNames: string[]
    roomLayouts: string[]
    paymentModes: string[]
    roomStatus: string[]
    allotmentStatus: string[]
    complaintStatus: string[]
    floors: string[]
}

// API Response Interface
interface MasterDataResponse {
    status: boolean
    message: string
    building_names: string[]
    room_layouts: string[]
    payment_modes: string[]
    room_status: string[]
    allotment_status: string[]
    complaint_status: string[]
    floors: string[]
    errors: unknown
}

// Redux State
interface MasterDataState {
    data: MasterData
    status: "idle" | "loading" | "succeeded" | "failed"
    error: string | null
}

const initialState: MasterDataState = {
    data: {
        buildingNames: [],
        roomLayouts: [],
        paymentModes: [],
        roomStatus: [],
        allotmentStatus: [],
        complaintStatus: [],
        floors: [],
    },
    status: "idle",
    error: null,
}


// Fetch Master Data
export const fetchMasterData = createAsyncThunk<
  MasterData,
  void,
  { rejectValue: string; state: { masterData: MasterDataState } }
>(
  "masterData/fetchMasterData",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get<MasterDataResponse>("/worker/master-data/", { showLoader: false })
      const data = res.data

      return {
        buildingNames: data.building_names,
        roomLayouts: data.room_layouts,
        paymentModes: data.payment_modes,
        roomStatus: data.room_status,
        allotmentStatus: data.allotment_status,
        complaintStatus: data.complaint_status,
        floors: data.floors,
      }
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, "Unable to fetch master data"))
    }
  },
  {
    // Don't refetch if it's already loaded or loading. A failed attempt can retry.
    condition: (_, { getState }) => {
      const { status } = getState().masterData
      return status !== "succeeded" && status !== "loading"
    },
  }
)

// Slice
const masterDataSlice = createSlice({
    name: "masterData",
    initialState,
    reducers: {
        clearMasterData(state) {
            state.data = initialState.data
            state.status = "idle"
            state.error = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMasterData.pending, (state) => {
                state.status = "loading"
                state.error = null
            })
            .addCase(fetchMasterData.fulfilled, (state, action) => {
                state.data = action.payload
                state.status = "succeeded"
                state.error = null
            })
            .addCase(fetchMasterData.rejected, (state, action) => {
                state.status = "failed"
                state.error = action.payload ?? "Failed to fetch master data"
            })
            .addCase(logout, () => initialState)     // wipe on logout, session expiry, idle timeout

            
    },
})

export const { clearMasterData } = masterDataSlice.actions

export default masterDataSlice.reducer
