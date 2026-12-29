import type { LucideIcon } from "lucide-react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Building2, LogOut, User } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { logout } from "@/features/auth/authSlice"
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarHeader, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarRail,
} from "@/components/ui/sidebar"

export interface NavItem {
  title: string
  url: string
  icon: LucideIcon
}

interface AppSidebarProps {
  label: string        // "Owner" or "Tenant"
  homeUrl: string      // "/owner" or "/tenant"
  items: NavItem[]
}

export default function AppSidebar({ label, homeUrl, items }: AppSidebarProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const user = useAppSelector((s) => s.auth.user)

  const isActive = (url: string) =>
    url === homeUrl ? pathname === url : pathname.startsWith(url)

  const onLogout = () => {
    dispatch(logout())
    navigate("/", { replace: true })
  }

const displayName = user?.name || user?.username || "User";

const words = displayName.trim().split(/\s+/).filter(Boolean);

const initials =
  words.length > 1
    ? `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
    : words[0]?.[0]?.toUpperCase() || "U";

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-14 justify-center border-b px-4">
        <Link to={homeUrl} className="flex items-center gap-2 font-semibold">
          <Building2 className="size-5 shrink-0" />
          <span className="truncate group-data-[collapsible=icon]:hidden">RentEase</span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    isActive={isActive(item.url)}
                    render={<Link to={item.url} />}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t">
        <SidebarMenu>
          {/* User card */}
          <SidebarMenuItem>
            <div
              title={displayName}
              className="flex items-center gap-2 rounded-md p-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0 hover:cursor-default"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground]">
                {initials}
              </div>

              <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                <p className="truncate text-sm font-semibold leading-tight">{displayName}</p>
                <p className="truncate text-xs capitalize text-muted-foreground">{user?.role}</p>
              </div>
            </div>
          </SidebarMenuItem>

          {/* Logout */}
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Logout" onClick={onLogout}>
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}