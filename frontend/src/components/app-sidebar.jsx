
import {
  DumbbellIcon,
  LayoutDashboardIcon,
  UsersIcon,
  CreditCardIcon,
  ChartBarIcon,
} from "lucide-react"

// Navegación principal de GymControl
import { NavMain } from "@/components/nav-main"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// Secciones disponibles en GymControl
const data = {
  navMain: [
    {
      title: "Inicio",
      url: "#inicio",
      icon: <LayoutDashboardIcon />,
    },
    {
      title: "Miembros",
      url: "#miembros",
      icon: <UsersIcon />,
    },
    {
      title: "Pagos",
      url: "#pagos",
      icon: <CreditCardIcon />,
    },
    {
      title: "Ingresos",
      url: "#ingresos",
      icon: <ChartBarIcon />,
    },
  ],
}

// Menú lateral de GymControl
export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      {/* Identidad de GymControl */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="#inicio" />}
            >
              <DumbbellIcon className="size-5!" />

              <span className="text-base font-semibold">
                GymControl
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Navegación */}
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
    </Sidebar>
  )
}
