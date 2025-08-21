"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, Star, Users, Award, Menu, X } from "lucide-react"

export function AnimatedHero() {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  const handleEnrollment = () => {
    // Scroll to courses section to show pricing options
    scrollToSection("cursos")
  }

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    setIsVisible(true)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const heroOpacity = Math.max(0, 1 - scrollY / 600)
  const headerOpacity = Math.min(1, scrollY / 300)

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out"
        style={{
          opacity: headerOpacity,
          backgroundColor: `rgba(15, 23, 42, ${headerOpacity * 0.95})`,
          backdropFilter: `blur(${headerOpacity * 16}px)`,
          transform: `translateY(${headerOpacity === 0 ? "-100%" : "0"})`,
          borderBottom: `1px solid rgba(255, 255, 255, ${headerOpacity * 0.1})`,
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-xl sm:text-2xl text-heading gradient-text-primary">MEGAPRO</span>
              <span className="ml-1 sm:ml-2 text-xs sm:text-sm text-white/60 font-medium tracking-[0.2em] uppercase text-caption">
                ACADEMY
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-6 lg:space-x-10">
              {[
                { href: "#cursos", label: "Cursos" },
                { href: "#afiliados", label: "Afiliados" },
                { href: "#contacto", label: "Contacto" },
              ].map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href.replace("#", ""))}
                  className="relative text-white/80 hover:text-white transition-colors duration-300 font-medium text-sm uppercase tracking-wide text-body"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <Button
                onClick={handleEnrollment}
                className="hidden sm:flex bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-4 sm:px-6 py-2 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 text-body"
              >
                <span className="hidden lg:inline">Comenzar Ahora</span>
                <span className="lg:hidden">Comenzar</span>
              </Button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-white/80 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-white/10 animate-in slide-in-from-top-2 duration-300">
              <nav className="flex flex-col space-y-1 pt-4">
                {[
                  { href: "#cursos", label: "Cursos" },
                  { href: "#afiliados", label: "Afiliados" },
                  { href: "#contacto", label: "Contacto" },
                ].map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href.replace("#", ""))}
                    className="text-white/80 hover:text-white transition-colors font-medium py-3 px-4 rounded-lg hover:bg-white/5 text-center text-body"
                  >
                    {item.label}
                  </button>
                ))}
                <Button
                  onClick={handleEnrollment}
                  className="mt-4 mx-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-semibold py-3 text-body"
                >
                  Comenzar Ahora
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        </div>

        {/* Hero Content */}
        <div
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
          style={{ opacity: heroOpacity, transform: `translateY(${scrollY * 0.2}px)` }}
        >
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-display mb-4 sm:mb-6 mt-8 sm:mt-12 transition-all duration-1000 delay-300 leading-[0.9] ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <span className="gradient-text-primary">MEGA PRO</span>
            <br />
            <span className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-wider">
              ACADEMY
            </span>
          </h1>

          <p
            className={`text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed px-4 transition-all duration-1000 delay-500 text-body ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            La formación más completa en{" "}
            <span className="gradient-text-secondary font-semibold">negocios digitales</span> que transformará tu vida
            financiera
          </p>

          <div
            className={`grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12 max-w-4xl mx-auto transition-all duration-1000 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="text-center">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-pink-400 mx-auto mb-2" />
                <div className="text-xl sm:text-2xl text-heading text-white">+5,000</div>
                <div className="text-gray-400 text-xs sm:text-sm text-caption">Estudiantes Activos</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 mx-auto mb-2" />
                <div className="text-xl sm:text-2xl text-heading text-white">4.9/5</div>
                <div className="text-gray-400 text-xs sm:text-sm text-caption">Calificación Promedio</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                <Award className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400 mx-auto mb-2" />
                <div className="text-xl sm:text-2xl text-heading text-white">$2M+</div>
                <div className="text-gray-400 text-xs sm:text-sm text-caption">Generados por Estudiantes</div>
              </div>
            </div>
          </div>

          <div
            className={`flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 px-4 transition-all duration-1000 delay-900 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Button
              onClick={handleEnrollment}
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-full shadow-xl transition-all duration-300 hover:scale-105 text-body"
            >
              <span className="sm:hidden">Comenzar Transformación</span>
              <span className="hidden sm:inline">Comenzar Mi Transformación</span>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div
            className={`animate-bounce transition-all duration-1000 delay-1100 ${isVisible ? "opacity-100" : "opacity-0"}`}
          >
            <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-white/60 mx-auto" />
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-slate-900 to-transparent"></div>
      </section>
    </>
  )
}
