import type { LucideIcon } from "lucide-react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Building2, LogOut, User } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { logout } from "@/features/auth/authSlice"
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton,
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
          <SidebarGroupLabel>{label}</SidebarGroupLabel>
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
          <SidebarMenuItem>
            <div className="flex items-center truncate px-2 py-1 gap-1 group-data-[collapsible=icon]:hidden">
              <div>
                <User size={32} />
              </div>
              <div>
                <div className="flex items-center text-sm text-sidebar-accent-foreground">
                  {user?.name ?? user?.role}
                </div>
                <div className="text-xs text-muted-foreground">
                  {user?.role ?? user?.role}
                </div>

              </div>


            </div>

          </SidebarMenuItem>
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