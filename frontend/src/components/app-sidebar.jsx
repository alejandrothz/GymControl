
import {
  DumbbellIcon,
  LayoutDashboardIcon,
  UsersIcon,
  CreditCardIcon,
  ChartBarIcon,
  XIcon,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { Button } from "@/components/ui/button"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

// Navegación principal de GymControl
const navMain = [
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
]

// Menú fijo en computadora y desplegable en celular
export function AppSidebar({ ...props }) {
  const { isMobile, setOpenMobile } = useSidebar()

  // Cerrar el menú al seleccionar una sección
  function cerrarAlNavegar(evento) {
    if (isMobile && evento.target.closest("a[href^='#']")) {
      setOpenMobile(false)
    }
  }

  return (
    <Sidebar
      collapsible="none"
      {...props}
      style={{ "--sidebar-width-mobile": "15rem" }}
    >
      <SidebarHeader>
        <div className="flex items-center justify-between gap-2">
          <SidebarMenu className="min-w-0 flex-1">
            <SidebarMenuItem>
              <SidebarMenuButton
                render={<a href="#inicio" />}
                onClick={() => {
                  if (isMobile) setOpenMobile(false)
                }}
              >
                <DumbbellIcon className="size-5 text-primary" />
                <span className="text-base font-semibold">
                  GymControl
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>

          {/* Cerrar menú únicamente en celular */}
          {isMobile && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Cerrar menú"
              onClick={() => setOpenMobile(false)}
            >
              <XIcon className="size-5" />
            </Button>
          )}
        </div>
      </SidebarHeader>

      {/* Cerrar menú al navegar en celular */}
      <SidebarContent onClick={cerrarAlNavegar}>
        <NavMain items={navMain} />
      </SidebarContent>
    </Sidebar>
  )
}
