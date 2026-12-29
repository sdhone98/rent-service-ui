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
import AddRoomMasterDataView from "@/pages/owner/RoomsView/RoomMasterData/AddRoomMasterDataView"
import RegisterTenantView from "@/pages/owner/TenantsView/RegisterTenantView"
import AddAllotment from "@/pages/owner/RoomsView/Allotment/AddAllotment"
import CreateTransactionView from "@/pages/owner/TransactionView/CreateTransactionView"
import TenantDetailsView from "@/pages/owner/TenantsView/Details/TenantDetailsView"
import RoomMasterDataDetailsView from "@/pages/owner/RoomsView/RoomMasterData/Details/RoomMasterDataDetailsView"
import AllotmentDetailsView from "@/pages/owner/RoomsView/Allotment/Details/AllotmentDetailsView"
import MyLease from "@/pages/tenant/MyLease"
import TenantPersonalDetails from "@/pages/tenant/TenantPersonalDetails"
import Payments from "@/pages/tenant/Payments"
import Complainants from "@/pages/tenant/Complainants"
import ComplainantsMaster from "@/pages/owner/ComplainantsMaster"
import CreateComplainantsMaster from "@/pages/owner/ComplainsView/CreateComplainantsMaster"
import CreateComplainant from "@/pages/tenant/CreateComplainant"
import ComplainantsDetailsView from "@/pages/owner/ComplainsView/Details/ComplainantsDetailsView"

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
          { path: "/owner/tenants/add", element: <RegisterTenantView /> },
          { path: "/owner/tenants/:id", element: <TenantDetailsView /> },
          { path: "/owner/rooms", element: <Rooms /> },
          { path: "/owner/rooms/add", element: <AddRoomMasterDataView /> },
          { path: "/owner/rooms/:id", element: <RoomMasterDataDetailsView /> },
          { path: "/owner/rooms/allotment/add", element: <AddAllotment /> },
          { path: "/owner/rooms/allotment/:id", element: <AllotmentDetailsView /> },
          { path: "/owner/transactions", element: <Transactions /> },
          { path: "/owner/transactions/add", element: <CreateTransactionView /> },
          { path: "/owner/complainants", element: <ComplainantsMaster /> },
          { path: "/owner/complainants/add", element: <CreateComplainantsMaster /> },
          { path: "/owner/complainants/:id", element: <ComplainantsDetailsView /> },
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
          { path: "/tenant/lease", element: <MyLease /> },
          { path: "/tenant/details", element: <TenantPersonalDetails /> },
          { path: "/tenant/payments", element: <Payments /> },
          { path: "/tenant/complainants", element: <Complainants /> },
          { path: "/tenant/complainants/add", element: <CreateComplainant /> },
        ],
      },
    ],
  },

  { path: "*", element: <Navigate to="/" replace /> },
])