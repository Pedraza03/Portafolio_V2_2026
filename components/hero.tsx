"use client"

import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />

      {/* Animated grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 rounded-full border border-primary/30 bg-primary/5">
            <span className="text-primary text-sm font-medium">"Disponible para nuevas oportunidades" o "Abierto a proyectos Tecnológicos"</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance">
            Hola, soy <span className="text-primary italic">Andres Camilo Pedraza Suarez</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed text-pretty">
            Mi enfoque se centra en escribir código limpio, mantenible y orientado a resultados. Desde el diseño de la arquitectura hasta la implementación en la nube, optimizo cada etapa del ciclo de vida del software para garantizar productos de alto rendimiento y fácil escalabilidad.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="px-8" asChild>
              <a href="#proyectos">Ver proyectos</a>
            </Button>
            <Button size="lg" variant="outline" className="px-8 bg-transparent" asChild>
              <a href="#contacto">Contactar</a>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com/Pedraza03"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-200"
            >
              <Github className="size-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/andres-camilo-pedraza-suarez-206535379/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-200"
            >
              <Linkedin className="size-5" />
            </a>
            <a
              href="camilopedraza630@gmail.com"
              className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-200"
            >
              <Mail className="size-5" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="size-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
