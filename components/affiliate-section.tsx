"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Users, TrendingUp, Award } from "lucide-react"

export function AffiliateSection() {
  const handleAffiliateRegistration = () => {
    const phoneNumber = "+5491141402061"
    const message =
      "¡Hola! Me interesa registrarme como afiliado de MEGA PRO ACADEMY. ¿Podrían brindarme información sobre el programa de afiliados y cómo empezar?"
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="afiliados" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Programa de Afiliados MEGA PRO
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Únete a nuestro programa de afiliados y genera ingresos pasivos recomendando la mejor formación en negocios
            digitales del mercado
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">¿Por Qué Ser Afiliado de MEGA PRO?</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <DollarSign className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Comisiones Altas</h4>
                  <p className="text-muted-foreground">Gana hasta 50% de comisión por cada venta referida</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Users className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Producto de Calidad</h4>
                  <p className="text-muted-foreground">
                    Promociona un curso con resultados comprobados y alta satisfacción
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <TrendingUp className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Soporte Completo</h4>
                  <p className="text-muted-foreground">Materiales de marketing, landing pages y soporte dedicado</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Award className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Pagos Puntuales</h4>
                  <p className="text-muted-foreground">Recibe tus comisiones cada 15 días sin demoras</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardHeader className="text-center">
                <CardTitle className="text-xl">Calculadora de Ganancias</CardTitle>
                <CardDescription>Ejemplos reales de ingresos mensuales</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-background rounded-lg">
                  <span className="text-sm">5 ventas/mes × $74.50</span>
                  <span className="font-bold text-primary">$372.50</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background rounded-lg">
                  <span className="text-sm">15 ventas/mes × $74.50</span>
                  <span className="font-bold text-primary">$1,117.50</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-background rounded-lg">
                  <span className="text-sm">30 ventas/mes × $74.50</span>
                  <span className="font-bold text-primary">$2,235.00</span>
                </div>
                <div className="text-center pt-2">
                  <p className="text-xs text-muted-foreground">*Basado en comisión del 50% del curso estándar</p>
                </div>
              </CardContent>
            </Card>
            <div className="mt-6">
              <img
                src="https://conecta.tec.mx/sites/default/files/styles/header_full/public/2020-09/consejos-clases-linea-profesores-harvard-tec.webp?itok=jNLELWGg"
                alt="Educación online de calidad"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">¿Listo Para Empezar?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Únete a más de 500 afiliados que ya están generando ingresos pasivos con MEGA PRO ACADEMY. El registro es
            gratuito y puedes empezar a ganar desde tu primera referencia.
          </p>
          <div className="flex justify-center">
            <Button
              onClick={handleAffiliateRegistration}
              size="lg"
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
            >
              Registrarme Como Afiliado
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
