
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { api, getErrorMessage } from "@/lib/api"

interface BuildingState {
    data: string[]
    status: "idle" | "loading" | "succeeded" | "failed"
    error: string | null
}

const initialState: BuildingState = {
    data: [],
    status: "idle",
    error: null,
}

// Fetch Building Names
export const fetchBuildings = createAsyncThunk<
    string[],
    void,
    { rejectValue: string }
>(
    "buildings/fetchBuildings",
    async (_, { rejectWithValue }) => {
        try {
            const res = await api.get<string[]>(
                "/worker/room-master/",
                {
                    params: { build_name_list: "" },
                    showLoader: false,
                }
            )

            return res.data

        } catch (err) {
            return rejectWithValue(
                getErrorMessage(err, "Unable to fetch buildings")
            )
        }
    }
)

const buildingSlice = createSlice({
    name: "buildings",
    initialState,
    reducers: {
        clearBuildings(state) {
            state.data = []
            state.status = "idle"
            state.error = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchBuildings.pending, (state) => {
                state.status = "loading"
                state.error = null
            })
            .addCase(fetchBuildings.fulfilled, (state, action) => {

                state.data = action.payload
                state.status = "succeeded"
            })
            .addCase(fetchBuildings.rejected, (state, action) => {
                state.status = "failed"
                state.error = action.payload ?? "Failed to fetch buildings"
            })
    },
})

export const { clearBuildings } = buildingSlice.actions

export default buildingSlice.reducer
