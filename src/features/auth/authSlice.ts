import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { api, getErrorMessage } from "@/lib/api"
import { tokenStorage } from "@/lib/tokenStorage"
import type { Role, User } from "@/types/auth"

interface LoginData {
  access: string
  refresh: string
  user: { id: number; username: string; name?: string; role: string }
}

interface AuthState {
  user: User | null
  status: "authenticated" | "unauthenticated"
  error: string | null
}

// Restore the session on page load / direct URL entry
const initialUser = tokenStorage.getAccess() ? tokenStorage.getUser() : null

const initialState: AuthState = {
  user: initialUser,
  status: initialUser ? "authenticated" : "unauthenticated",
  error: null,
}

export const loginUser = createAsyncThunk<
  User,
  { username: string; password: string },
  { rejectValue: string }
>("auth/login", async (creds, { rejectWithValue }) => {
  try {
    const { data } = await api.post<LoginData>("/auth/login/", creds) // already unwrapped

    const role = data.user.role.toLowerCase() as Role   // "TENANT" → "tenant"
    if (role !== "owner" && role !== "tenant") {
      return rejectWithValue(`Unknown role: ${data.user.role}`)
    }

    const user: User = { ...data.user, role }
    tokenStorage.setTokens(data.access, data.refresh)
    tokenStorage.setUser(user)
    tokenStorage.touchActivity()
    
    return user
  } catch (err) {
    return rejectWithValue(getErrorMessage(err, "Invalid username or password"))
  }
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
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer