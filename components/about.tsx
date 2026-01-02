import { Code2, Rocket, Users } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Código Limpio",
    description: "Escribo código mantenible, escalable y bajo estándares de Clean Code, facilitando la evolución constante del producto.",
  },
  {
    icon: Rocket,
    title: "Rendimiento",
    description: "Optimizo la arquitectura y el despliegue en AWS para garantizar tiempos de respuesta mínimos y alta disponibilidad.",
  },
  {
    icon: Users,
    title: "Colaboración",
    description: "Trabajo bajo metodologías ágiles, aportando claridad técnica y soluciones creativas en equipos multidisciplinarios.",
  },
]

export function About() {
  return (
    <section id="sobre-mi" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Sobre mí</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8" />
          <p className="text-muted-foreground text-lg leading-relaxed">
            Soy un Desarrollador Full Stack apasionado por la arquitectura de software robusta y el despliegue en la nube. Me especializo en construir aplicaciones que no solo funcionan, sino que escalan eficientemente mediante servicios de AWS. Mi objetivo es transformar desafíos complejos en soluciones digitales de alto impacto, priorizando siempre la experiencia del usuario y la excelencia técnica.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <item.icon className="size-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
