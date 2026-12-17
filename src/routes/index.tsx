import { createBrowserRouter, Navigate } from "react-router-dom"
import RequireAuth from "./RequireAuth"
import GuestOnly from "./GuestOnly"
import Home from "@/pages/Home"
import LoginPage from "@/features/auth/LoginPage"
import TenantDashboard from "@/pages/tenant/Dashboard"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import OwnerDashboard from "@/pages/owner/Dashboard"
import Tenants from "@/pages/owner/Tenants"
import Rooms from "@/pages/owner/Rooms"
import Transactions from "@/pages/owner/Transactions"
import AppSidebar from "@/components/common/AppSidebar"
import { ownerNav, tenantNav } from "./navigation"
import RegisterMain from "@/pages/owner/TenantsView/AddTenants"
import AddRoomMasterDataView from "@/pages/owner/RoomsView/AddRoomMasterDataView"

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },

  { element: <GuestOnly />, children: [{ path: "/login", element: <LoginPage /> }] },

  // OWNER: guard → layout (with sidebar) → pages
  {
    element: <RequireAuth allowedRoles={["owner"]} />,
    children: [
      {
        element: (
          <DashboardLayout
            sidebar={<AppSidebar label="Owner" homeUrl="/owner" items={ownerNav} />}
          />
        ),
        children: [
          { path: "/owner", element: <OwnerDashboard /> },
          { path: "/owner/tenants", element: <Tenants /> },
          { path: "/owner/tenants/add", element: <RegisterMain /> },
          { path: "/owner/rooms", element: <Rooms /> },
          { path: "/owner/rooms/add", element: <AddRoomMasterDataView /> },
          { path: "/owner/transactions", element: <Transactions /> },
        ],
      },
    ],
  },

  // TENANT (placeholder for now)
  {
    element: <RequireAuth allowedRoles={["tenant"]} />,
    children: [
      {
        element: (
          <DashboardLayout
            sidebar={<AppSidebar label="Tenant" homeUrl="/tenant" items={tenantNav} />}
          />
        ),
        children: [
          { path: "/tenant", element: <TenantDashboard /> },
          // { path: "/tenant/lease", element: <MyLease /> },
          // { path: "/tenant/payments", element: <Payments /> },
        ],
      },
    ],
  },

  { path: "*", element: <Navigate to="/" replace /> },
])