import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "RiBuzz – E-commerce para Emprendimiento Social",
    description:
      "Plataforma escalable que conecta emprendedoras con mercados globales. Incluye pasarela de pagos segura y control de stock.",
    image: "/Ribuzz_pagina_web.png",
    tags: ["React", "JavaScript", "CSS3", "HTML5", "Express", "Node.js"],
    github: "https://github.com/FT51Grupo02/ribuzz-general",
    demo: "https://ribuzz.vercel.app/",
  },
  {
    title: "ThreatSynergy Desktop App",
    description: "Software de escritorio para monitoreo proactivo de amenazas, integridad de datos y seguridad sistémica en tiempo real.",
    image: "/App_Gestion_de_Riesgo.png",
    tags: ["Tauri", "Rust", "React", "SQL", "Tailwind", "Vite"],
    github: "https://github.com/Pedraza03/Caracterizacion-de-Riesgos",
    demo: "https://www.instrumento-seguridad-riesgos.com/",
  },
  {
    title: "Proyectos en Desarrollo (WIP)",
    description:
      "Constantemente explorando nuevas tecnologías y desarrollando soluciones innovadoras.",
    image: "/Proyecto_en_Desarrollo.png",
    tags: ["Next.js", "OpenAI", "Vercel AI SDK", "Tailwind"],
    
  },
  {
    title: "Explorando Nuevas Fronteras",
    description:
      "Siempre aprendiendo y explorando nuevas ideas para futuras aplicaciones.",
    image: "/Futuras_ideas.png",
    tags: ["React", "D3.js", "Express", "PostgreSQL"],
  },
]

export function Projects() {
  return (
    <section id="proyectos" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Proyectos</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8" />
          <p className="text-muted-foreground text-lg">Una selección de mis proyectos más recientes y destacados.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="size-4 mr-2" />
                      Código
                    </a>
                  </Button>
                  <Button size="sm" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="size-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
