"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <Image
            src="https://i.postimg.cc/5067knZQ/logo.jpg"
            alt="MEGA PRO"
            width={40}
            height={40}
            className="rounded-lg"
          />
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            MEGA PRO ACADEMY
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#inicio" className="text-sm font-medium hover:text-primary transition-colors">
            Inicio
          </a>
          <a href="#cursos" className="text-sm font-medium hover:text-primary transition-colors">
            Cursos
          </a>
          <a href="#afiliados" className="text-sm font-medium hover:text-primary transition-colors">
            Afiliados
          </a>
          <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">Inscríbete Ahora</Button>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-background border-b md:hidden">
            <nav className="flex flex-col space-y-4 p-4">
              <a href="#inicio" className="text-sm font-medium hover:text-primary transition-colors">
                Inicio
              </a>
              <a href="#cursos" className="text-sm font-medium hover:text-primary transition-colors">
                Cursos
              </a>
              <a href="#afiliados" className="text-sm font-medium hover:text-primary transition-colors">
                Afiliados
              </a>
              <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 w-full">
                Inscríbete Ahora
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
