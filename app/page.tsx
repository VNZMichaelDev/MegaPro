import { AnimatedHero } from "@/components/animated-hero"
import { AnimatedCourseCards } from "@/components/animated-course-cards"
import { AffiliateSection } from "@/components/affiliate-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <div className="min-h-screen">
      <main>
        <AnimatedHero />
        <AnimatedCourseCards />
        <AffiliateSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
