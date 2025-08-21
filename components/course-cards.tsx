import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Crown, Gift } from "lucide-react"

export function CourseCards() {
  return (
    <section id="cursos" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Elige Tu Nivel de Formación
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dos opciones diseñadas para diferentes niveles de compromiso y objetivos empresariales
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Curso Estándar */}
          <Card className="relative border-2 hover:border-primary/50 transition-all duration-300">
            <CardHeader className="text-center pb-4">
              <Badge variant="secondary" className="w-fit mx-auto mb-2">
                Más Popular
              </Badge>
              <CardTitle className="text-2xl font-bold">Formación Estándar</CardTitle>
              <CardDescription className="text-base">
                Perfecto para emprendedores que buscan una base sólida
              </CardDescription>
              <div className="text-center mt-4">
                <span className="text-4xl font-bold text-primary">$149</span>
                <span className="text-muted-foreground"> USD</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Acceso completo a todos los módulos de formación</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Estrategias de marketing digital actualizadas</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Plantillas y herramientas descargables</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Soporte por email durante 3 meses</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Gift className="w-4 h-4 text-primary" />
                  Bonos Incluidos:
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Guía de automatización de ventas</li>
                  <li>• Pack de 50 plantillas de email marketing</li>
                  <li>• Acceso a webinars mensuales</li>
                </ul>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                Inscribirme Ahora
              </Button>
            </CardFooter>
          </Card>

          {/* Curso Exclusivo */}
          <Card className="relative border-2 border-primary/50 hover:border-primary transition-all duration-300 bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1">
                <Crown className="w-4 h-4 mr-1" />
                EXCLUSIVO
              </Badge>
            </div>
            <CardHeader className="text-center pb-4 pt-8">
              <CardTitle className="text-2xl font-bold">Formación Exclusiva</CardTitle>
              <CardDescription className="text-base">
                Para empresarios serios que buscan resultados extraordinarios
              </CardDescription>
              <div className="text-center mt-4">
                <span className="text-4xl font-bold text-primary">$450</span>
                <span className="text-muted-foreground"> USD</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm font-medium">Todo lo incluido en Estándar +</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Mentoría personalizada 1-a-1 (2 sesiones)</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Acceso a grupo VIP de networking</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Revisión personalizada de tu negocio</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Soporte prioritario por WhatsApp</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Gift className="w-4 h-4 text-primary" />
                  Bonos Exclusivos:
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Masterclass privada con casos de éxito</li>
                  <li>• Kit completo de automatización avanzada</li>
                  <li>• Acceso de por vida a actualizaciones</li>
                  <li>• Certificación oficial MEGA PRO</li>
                </ul>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                Acceso Exclusivo
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground mb-4">
            🔒 Pago seguro • 💰 Garantía de 30 días • 🎯 Resultados comprobados
          </p>
          <Button variant="outline" className="border-primary/30 hover:bg-primary/10 bg-transparent">
            ¿Tienes preguntas? Contáctanos
          </Button>
        </div>
      </div>
    </section>
  )
}
