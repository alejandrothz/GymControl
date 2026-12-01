
// Encabezado principal de GymControl
// Sin botón para ocultar la barra lateral ni nombre duplicado

export function SiteHeader() {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center border-b px-6">
      <span className="text-sm text-muted-foreground">
        Sistema de administración
      </span>
    </header>
  )
}
