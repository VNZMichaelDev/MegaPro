"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Footer() {
  const handleStartNow = () => {
    const coursesSection = document.getElementById("cursos")
    if (coursesSection) {
      coursesSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleContact = () => {
    // In a real app, this would open contact form or redirect to contact page
    alert("Abriendo formulario de contacto...")
    // window.location.href = '/contact'
  }

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src="https://i.postimg.cc/5067knZQ/logo.jpg"
                alt="MEGA PRO"
                width={32}
                height={32}
                className="rounded-lg"
              />
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                MEGA PRO ACADEMY
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              La academia líder en formación de negocios digitales. Transformamos emprendedores en empresarios exitosos
              con estrategias probadas y mentores expertos.
            </p>
            <div className="flex gap-4">
              <Button onClick={handleStartNow} className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                Comenzar Ahora
              </Button>
              <Button
                onClick={handleContact}
                variant="outline"
                className="border-primary/30 hover:bg-primary/10 bg-transparent"
              >
                Contactar
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Cursos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Formación Estándar
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Formación Exclusiva
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Programa de Afiliados
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Soporte</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Centro de Ayuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Garantía de Reembolso
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 MEGA PRO ACADEMY. Todos los derechos reservados. Transformando emprendedores en empresarios exitosos.
          </p>
        </div>
      </div>
    </footer>
  )
}
