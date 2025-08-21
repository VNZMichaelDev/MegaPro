import { Button } from "@/components/ui/button"
import { CheckCircle, Star } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="py-20 px-4 bg-gradient-to-br from-background via-muted/20 to-accent/10">
      <div className="container mx-auto text-center max-w-4xl">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full text-sm font-medium text-primary border border-primary/20">
            🚀 Formación Profesional en Negocios Digitales
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent leading-tight">
          MEGA PRO ACADEMY
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
          Domina las estrategias más efectivas para crear y escalar tu negocio digital. Aprende de expertos que han
          generado millones en ventas online.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-lg px-8 py-4">
            Ver Cursos Disponibles
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-4 border-primary/30 hover:bg-primary/10 bg-transparent"
          >
            Programa de Afiliados
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center">
            <CheckCircle className="w-8 h-8 text-primary mb-2" />
            <h3 className="font-semibold mb-1">Contenido Actualizado</h3>
            <p className="text-sm text-muted-foreground">Estrategias probadas en 2024</p>
          </div>
          <div className="flex flex-col items-center">
            <Star className="w-8 h-8 text-primary mb-2" />
            <h3 className="font-semibold mb-1">Mentores Expertos</h3>
            <p className="text-sm text-muted-foreground">Aprende de los mejores</p>
          </div>
          <div className="flex flex-col items-center">
            <CheckCircle className="w-8 h-8 text-primary mb-2" />
            <h3 className="font-semibold mb-1">Resultados Garantizados</h3>
            <p className="text-sm text-muted-foreground">O te devolvemos tu dinero</p>
          </div>
        </div>
      </div>
    </section>
  )
}
