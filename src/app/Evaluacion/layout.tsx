import { SidebarProvider } from "@/components/evaluacion/satisfaccion/ui/ui/sidebar"
import { AppSidebar } from "@/components/evaluacion/appSidebar"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 p-6">{children}</main>
    </SidebarProvider>
  )
}
