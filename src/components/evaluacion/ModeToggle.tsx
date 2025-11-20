'use client'
import * as React from "react"
import { Sun, Moon } from "lucide-react"

import { Button } from "@/components/evaluacion/satisfaccion/ui/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/evaluacion/satisfaccion/ui/ui/dropdown-menu"

export function ModeToggle() {
  const [theme, setThemeState] = React.useState<"theme-light" | "dark" | "system">("theme-light")

  // Leer preferencia guardada al montar
  React.useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "theme-light" | "dark" | "system" | null
    setThemeState(savedTheme || "theme-light")
  }, [])

  // Aplicar tema y guardar preferencia
  React.useEffect(() => {
    const html = document.documentElement

    const isDark =
      theme === "dark" ||
      (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)

    html.classList[isDark ? "add" : "remove"]("dark")
    localStorage.setItem("theme", theme)
  }, [theme])

  // Listener para cambios en el sistema si theme === system
  React.useEffect(() => {
    if (theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
      const handler = (e: MediaQueryListEvent) => {
        document.documentElement.classList[e.matches ? "add" : "remove"]("dark")
      }
      mediaQuery.addEventListener("change", handler)
      return () => mediaQuery.removeEventListener("change", handler)
    }
  }, [theme])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
        >
          {/* Sol */}
          <Sun
            className={`absolute h-[1.2rem] w-[1.2rem] transition-all duration-300 ease-in-out
              ${theme === "dark" ? "opacity-0 scale-50 rotate-45" : "opacity-100 scale-100 rotate-0"}
              text-yellow-400`}
          />
          {/* Luna */}
          <Moon
            className={`absolute h-[1.2rem] w-[1.2rem] transition-all duration-300 ease-in-out
              ${theme === "dark" ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 -rotate-45"}
              text-gray-200`}
          />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setThemeState("theme-light")}>Light</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setThemeState("dark")}>Dark</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setThemeState("system")}>System</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
