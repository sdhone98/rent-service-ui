import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { api } from "@/lib/api"
import { tokenStorage } from "@/lib/tokenStorage"
import type { User } from "@/types/auth"

type Status = "loading" | "authenticated" | "unauthenticated"
interface AuthState { user: User | null; status: Status; error: string | null }

// If a token exists we must verify it before deciding anything,
// otherwise a page refresh would briefly look "logged out".
const initialState: AuthState = {
  user: null,
  status: tokenStorage.getAccess() ? "loading" : "unauthenticated",
  error: null,
}

export const loginUser = createAsyncThunk<User, { email: string; password: string }, { rejectValue: string }>(
  "auth/login",
  async (creds, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/auth/login/", creds)
      tokenStorage.setTokens(data.access, data.refresh)
      const me = await api.get<User>("/auth/me/")
      return me.data
    } catch {
      return rejectWithValue("Invalid email or password")
    }
  }
)

export const loadUser = createAsyncThunk<User>("auth/loadUser", async () => {
  const { data } = await api.get<User>("/auth/me/")
  return data
})

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      tokenStorage.clear()
      state.user = null
      state.status = "unauthenticated"
    },
  },
  extraReducers: (b) => {
    b.addCase(loginUser.pending, (s) => { s.error = null })
     .addCase(loginUser.fulfilled, (s, a) => { s.user = a.payload; s.status = "authenticated" })
     .addCase(loginUser.rejected, (s, a) => { s.error = a.payload ?? "Login failed" })
     .addCase(loadUser.fulfilled, (s, a) => { s.user = a.payload; s.status = "authenticated" })
     .addCase(loadUser.rejected, (s) => { tokenStorage.clear(); s.user = null; s.status = "unauthenticated" })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer