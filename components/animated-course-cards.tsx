"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Crown } from "lucide-react"

export function AnimatedCourseCards() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const openWhatsApp = (courseType: "standard" | "exclusive") => {
    const phoneNumber = "+5491141402061"

    const messages = {
      standard: `¡Hola! Me interesa el curso MEGA PRO ESTÁNDAR por $149 USD. ¿Podrían ayudarme con el proceso de inscripción y métodos de pago disponibles?`,
      exclusive: `¡Hola! Me interesa el curso MEGA PRO EXCLUSIVO por $450 USD con mentoría personalizada. ¿Podrían brindarme más detalles sobre el programa VIP?`,
    }

    const message = messages[courseType]
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  const handleCourseEnrollment = (courseType: "standard" | "exclusive") => {
    openWhatsApp(courseType)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const courses = [
    {
      title: "MEGA PRO ESTÁNDAR",
      price: "$149",
      originalPrice: "$299",
      popular: false,
      icon: <Zap className="w-6 h-6" />,
      image: "https://i.postimg.cc/qRqkgxyk/13.jpg",
      features: [
        "Acceso completo a la plataforma por 12 meses",
        "Más de 100 horas de contenido premium",
        "Estrategias probadas de monetización",
        "Soporte técnico 24/7",
        "Certificación oficial",
        "Acceso a comunidad privada",
        "Actualizaciones gratuitas de por vida",
      ],
      bonuses: [
        "BONUS 1: Plantillas de Email Marketing ($97)",
        "BONUS 2: Pack de Herramientas Digitales ($147)",
        "BONUS 3: Masterclass de Ventas ($197)",
      ],
    },
    {
      title: "MEGA PRO EXCLUSIVO",
      price: "$450",
      originalPrice: "$899",
      popular: true,
      icon: <Crown className="w-6 h-6" />,
      image: "https://i.postimg.cc/3Rq3G0F2/12.jpg",
      features: [
        "Todo lo incluido en Estándar",
        "Mentoría personalizada 1 a 1",
        "Revisión de tu negocio por expertos",
        "Acceso VIP a eventos exclusivos",
        "Grupo mastermind privado",
        "Soporte prioritario",
        "Garantía de resultados 90 días",
      ],
      bonuses: [
        "BONUS 1: Consultoría personalizada ($497)",
        "BONUS 2: Acceso a red de contactos VIP ($297)",
        "BONUS 3: Implementación paso a paso ($397)",
      ],
    },
  ]

  return (
    <section ref={sectionRef} id="cursos" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 mt-4">
            <span className="bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
              Elige Tu Nivel
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Dos opciones diseñadas para diferentes etapas de tu journey empresarial
          </p>
        </div>

        {/* Video Section */}
        <div
          className={`text-center mb-16 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
              <iframe
                src="https://www.youtube.com/embed/0gS_p625rKE"
                title="MEGA PRO ACADEMY - Video Presentación"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {courses.map((course, index) => (
            <Card
              key={course.title}
              className={`relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700 hover:border-pink-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/10 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {course.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-center py-2 font-semibold z-10">
                  🔥 MÁS POPULAR
                </div>
              )}

              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent"></div>

                {/* Icon overlay */}
                <div className="absolute bottom-4 left-4">
                  <div
                    className={`p-3 rounded-full backdrop-blur-sm ${
                      course.popular ? "bg-gradient-to-r from-pink-500/80 to-purple-600/80" : "bg-slate-700/80"
                    } text-white shadow-lg`}
                  >
                    {course.icon}
                  </div>
                </div>

                {/* Price badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1">
                    <span className="text-2xl font-bold text-white">{course.price}</span>
                    <span className="text-sm text-gray-300 line-through ml-2">{course.originalPrice}</span>
                  </div>
                </div>
              </div>

              <CardHeader className={`${course.popular ? "pt-6" : "pt-6"}`}>
                <CardTitle className="text-2xl font-bold text-white mb-2">{course.title}</CardTitle>
                <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30 w-fit">
                  50% de Descuento
                </Badge>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Features */}
                <div>
                  <h4 className="font-semibold text-white mb-3 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-400" />
                    Incluye:
                  </h4>
                  <ul className="space-y-2">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-gray-300">
                        <Check className="w-4 h-4 mr-2 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bonuses */}
                <div>
                  <h4 className="font-semibold text-white mb-3 flex items-center">
                    <Zap className="w-4 h-4 mr-2 text-pink-400" />
                    Bonuses Exclusivos:
                  </h4>
                  <ul className="space-y-2">
                    {course.bonuses.map((bonus, idx) => (
                      <li key={idx} className="flex items-start text-gray-300">
                        <Check className="w-4 h-4 mr-2 text-pink-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{bonus}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  onClick={() => handleCourseEnrollment(course.popular ? "exclusive" : "standard")}
                  className="w-full py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 shadow-lg hover:shadow-pink-500/25"
                >
                  {course.popular ? "Comenzar Ahora - VIP" : "Comenzar Ahora"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Guarantee */}
        <div
          className={`text-center mt-12 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30 rounded-2xl p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-2">🛡️ Garantía de 30 Días</h3>
            <p className="text-gray-300">Si no estás 100% satisfecho, te devolvemos tu dinero sin preguntas</p>
          </div>
        </div>
      </div>
    </section>
  )
}
