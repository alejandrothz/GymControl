
import { DumbbellIcon } from "lucide-react"

import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

// Encabezado principal de GymControl
export function SiteHeader() {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        {/* Botón para abrir y cerrar el menú lateral */}
        <SidebarTrigger className="-ml-1" />

        <Separator
          orientation="vertical"
          className="mx-2 h-4 data-vertical:self-auto"
        />

        {/* Identidad de la aplicación */}
        <DumbbellIcon className="size-5" />

        <h1 className="text-base font-semibold">
          GymControl
        </h1>
      </div>
    </header>
  )
}
