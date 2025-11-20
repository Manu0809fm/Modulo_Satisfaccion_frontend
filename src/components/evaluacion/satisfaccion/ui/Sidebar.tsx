"use client"

import * as React from "react"
import { cn } from "@/lib/evaluacion/satisfaccion/utils"
import { motion } from "framer-motion"
import {
  Home,
  FileText,
  BarChart3,
  Download,
  ChevronLeft
} from "lucide-react"

/* --- CONTEXTO --- */
const SidebarContext = React.createContext<{
  open: boolean
  setOpen: (value: boolean) => void
}>({
  open: true,
  setOpen: () => {},
})

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(true)
  return (
    <SidebarContext.Provider value={{ open, setOpen }}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebar() {
  return React.useContext(SidebarContext)
}

/* --- SIDEBAR PRINCIPAL --- */
export function Sidebar() {
  const { open, setOpen } = useSidebar()

  const links = [
    { href: "/evaluacion/satisfaccion/admin/dashboard", label: "Dashboard", icon: Home },
    { href: "/evaluacion/satisfaccion/admin/encuestas", label: "Encuestas", icon: FileText },
    { href: "/evaluacion/satisfaccion/admin/analysis", label: "Análisis", icon: BarChart3 },
    { href: "/evaluacion/satisfaccion/admin/reportes", label: "Reportes", icon: Download },
  ]

  return (
    <motion.aside
      initial={false}
      animate={{ width: open ? 260 : 80 }}
      transition={{ duration: 0.25 }}
      className={cn(
        "flex flex-col h-screen border-r bg-card text-card-foreground shadow-sm"
      )}
    >
      {/* TOP SECTION */}
      <div className="flex items-center justify-between px-4 py-3 border-b">
        {open && (
          <div>
            <h1 className="text-lg font-semibold">Admin Panel</h1>
            <p className="text-xs text-muted-foreground">Satisfacción estudiantil</p>
          </div>
        )}

        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          <ChevronLeft
            className={cn(
              "w-5 h-5 transition-transform",
              !open && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* NAV LINKS */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {links.map((link) => {
          const Icon = link.icon
          return (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm",
                "hover:bg-accent hover:text-accent-foreground transition-all",
                open ? "justify-start" : "justify-center"
              )}
            >
              <Icon className="w-5 h-5" />
              {open && <span>{link.label}</span>}
            </a>
          )
        })}
      </nav>

      {/* FOOTER */}
      {open && (
        <div className="px-4 py-3 border-t text-xs text-muted-foreground">
          © 2025 IncaDev
        </div>
      )}
    </motion.aside>
  )
}

/* --- EXPORT --- */

export default function SidebarWrapper() {
  return (
    <SidebarProvider>
      <Sidebar />
    </SidebarProvider>
  )
}
