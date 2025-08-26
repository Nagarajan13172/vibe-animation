"use client"

import { Button } from "@/components/ui/button"
import { useTheme } from "@/context/theme-context"

import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

interface NavbarProps {
  onNavigate: (page: string) => void
}

export function Navbar({ onNavigate }: NavbarProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              VIBE
            </h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Button
                variant="ghost"
                onClick={() => onNavigate("/")}
                className="hover:bg-accent hover:text-accent-foreground"
              >
                Home
              </Button>
              <Button
                variant="ghost"
                onClick={() => onNavigate("/about")}
                className="hover:bg-accent hover:text-accent-foreground"
              >
                About
              </Button>
              <Button
                variant="ghost"
                onClick={() => onNavigate("/services")}
                className="hover:bg-accent hover:text-accent-foreground"
              >
                Services
              </Button>
              <Button
                variant="ghost"
                onClick={() => onNavigate("/contact")}
                className="hover:bg-accent hover:text-accent-foreground"
              >
                Contact
              </Button>
            </div>
          </div>

          {/* Theme Toggle */}
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-9 h-9"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
