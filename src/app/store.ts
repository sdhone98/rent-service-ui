import { configureStore } from "@reduxjs/toolkit"
import authReducer from "@/features/auth/authSlice"
import tenantsReducer from "@/features/tenants/tenantsSlice"

export const store = configureStore({
    reducer: {
        auth: authReducer,
        tenants: tenantsReducer,
    }
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
