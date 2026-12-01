
import { DumbbellIcon } from "lucide-react"

import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

// Encabezado responsive de GymControl
export function SiteHeader() {
  return (
    <header className="flex min-h-14 shrink-0 items-center border-b px-3 sm:px-6">
      <div className="flex w-full items-center gap-3">

        {/* Botón del menú: solo visible en celular */}
        <SidebarTrigger className="md:hidden" />

        {/* Separador: solo celular */}
        <Separator
          orientation="vertical"
          className="h-5 md:hidden"
        />

        {/* Identidad móvil */}
        <div className="flex items-center gap-2 md:hidden">
          <DumbbellIcon className="size-5 text-primary" />

          <span className="text-sm font-semibold">
            GymControl
          </span>
        </div>

        {/* Encabezado de computadora */}
        <span className="hidden text-sm text-muted-foreground md:block">
          Sistema de administración
        </span>

      </div>
    </header>
  )
}
