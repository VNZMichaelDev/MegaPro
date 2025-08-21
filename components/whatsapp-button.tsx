"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const phoneNumber = "+5491141402061"

  const openWhatsApp = (message: string) => {
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  const handleGeneralContact = () => {
    const message = "¡Hola! Me interesa conocer más sobre MEGA PRO ACADEMY. ¿Podrían brindarme más información?"
    openWhatsApp(message)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={handleGeneralContact}
        className="relative w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-2xl hover:shadow-green-500/25 transition-all duration-300 hover:scale-110 group"
        size="icon"
      >
        {/* Pulse animation ring */}
        <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></div>
        <div className="absolute inset-0 rounded-full bg-green-500 animate-pulse opacity-30"></div>

        {/* WhatsApp icon */}
        <MessageCircle className="w-7 h-7 text-white relative z-10 group-hover:rotate-12 transition-transform duration-300" />

        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          ¡Chatea con nosotros!
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
        </div>
      </Button>
    </div>
  )
}
