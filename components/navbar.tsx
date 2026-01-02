"use client"

import { useState, useEffect } from "react"
import { Menu, X, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"

const navLinks = [
  { name: "Inicio", href: "#inicio" },
  { name: "Sobre mí", href: "#sobre-mi" },
  { name: "Habilidades", href: "#habilidades" },
  { name: "Proyectos", href: "#proyectos" },
  { name: "Contacto", href: "#contacto" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4">
      <nav
        className={`mx-auto max-w-5xl flex items-center justify-between px-6 py-3 rounded-full border transition-all duration-300 ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-border shadow-lg shadow-black/5"
            : "bg-background/50 backdrop-blur-md border-border/50"
        }`}
      >
        {/* Logo */}
        <a href="#inicio" className="text-xl font-bold text-foreground tracking-tight">
          &lt;Dev /&gt;
        </a>

        {/* Desktop Nav - Links centrados */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-foreground/80 hover:text-foreground transition-colors duration-200 text-sm font-medium"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop - Botones derecha */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full hover:bg-foreground/10">
            {theme === "dark" ? (
              <Sun className="size-5 text-foreground" />
            ) : (
              <Moon className="size-5 text-foreground" />
            )}
            <span className="sr-only">Cambiar tema</span>
          </Button>
          <Button
            variant="outline"
            className="rounded-full border-border bg-transparent hover:bg-foreground/10 text-foreground"
            asChild
          >
            <a href="#contacto">Contactar</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-foreground hover:bg-foreground/10">
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-foreground hover:bg-foreground/10"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-5xl rounded-2xl bg-background/80 backdrop-blur-xl border border-border overflow-hidden">
          <ul className="px-6 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-foreground/80 hover:text-foreground transition-colors duration-200 text-sm font-medium block py-2"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-border">
              <Button
                variant="outline"
                className="w-full rounded-full border-border bg-transparent hover:bg-foreground/10"
                asChild
              >
                <a href="#contacto" onClick={() => setIsOpen(false)}>
                  Contactar
                </a>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
