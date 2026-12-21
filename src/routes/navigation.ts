import { Building2, CircleUserRound, FileText, Home, LayoutDashboard, Receipt, Users, Wallet } from "lucide-react"
import type { NavItem } from "@/components/common/AppSidebar"

export const ownerNav: NavItem[] = [
  { title: "Dashboard", url: "/owner", icon: LayoutDashboard },
  { title: "Tenants", url: "/owner/tenants", icon: Users },
  { title: "Rooms", url: "/owner/rooms", icon: Building2 },
  { title: "Transactions", url: "/owner/transactions", icon: Receipt },
  { title: "Sample", url: "/owner/sample", icon: Home },
]

export const tenantNav: NavItem[] = [
  { title: "Dashboard", url: "/tenant", icon: LayoutDashboard },
  { title: "My Lease", url: "/tenant/lease", icon: FileText },
  { title: "Person Details", url: "/tenant/details", icon: CircleUserRound },
  { title: "Payments", url: "/tenant/payments", icon: Wallet },
  { title: "Sample", url: "/owner/sample", icon: Home },
]