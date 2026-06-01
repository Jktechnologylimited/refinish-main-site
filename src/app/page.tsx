import Hero from "@/components/Hero"
import Services from "@/components/Services"
import WhyChooseUs from "@/components/WhyChooseUs"
import Gallery from "@/components/Gallery"
import Testimonials from "@/components/Testimonials"
import FAQ from "@/components/FAQ"
import ContactCTA from "@/components/ContactCTA"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </main>
  )
}
