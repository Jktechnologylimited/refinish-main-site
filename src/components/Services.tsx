import Image from "next/image"
import Link from "next/link"
import { Paintbrush, Sparkles, Droplets, Wrench, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Paintbrush,
    title: "Car Painting",
    headline: "Get That Brand New Look Without Traces of Old Paint",
    description: "Our oven-baked painting erases fades and scratches completely. Your car comes out looking like it just rolled off the lot — no traces left behind.",
    image: "/service-painting.jpg",
    features: ["Factory Finish", "No Traces", "Color Matching"],
  },
  {
    icon: Sparkles,
    title: "Chrome Delete",
    headline: "Achieve Perfect Chrome Delete for a Sleek Modern Style",
    description: "Tired of shiny chrome? We expertly dechrome for a modern, midnight black look that stands out perfectly on Port Harcourt roads.",
    image: "/after-mercedes.jpg",
    features: ["Midnight Black", "Modern Look", "Premium Finish"],
  },
  {
    icon: Droplets,
    title: "Deep Cleaning & Detailing",
    headline: "Enjoy Spotless Deep Cleaning and Detailing Inside Out",
    description: "Grime and dust vanish with our thorough detailing. Your interior feels fresh, making every drive comfortable and effortless.",
    image: "/service-detailing.jpg",
    features: ["Interior Revival", "Exterior Shine", "Odor Removal"],
  },
  {
    icon: Wrench,
    title: "Body Work",
    headline: "Professional Collision Repair & Panel Work",
    description: "From dents to collision damage, our experts restore your vehicle's body to perfect condition with precision craftsmanship.",
    image: "/service-bodywork.jpg",
    features: ["Dent Removal", "Panel Repair", "Collision Repair"],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-yellow-400 font-medium uppercase tracking-widest text-sm">What We Offer</span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 mb-6">
            OUR <span className="text-gradient-gold">SERVICES</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Expert painting, chrome delete, body work, deep cleaning, and detailing
            that transforms your vehicle in Port Harcourt.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.title}
              className="group relative overflow-hidden rounded-2xl bg-card-custom border border-white/10 hover:border-yellow-400/50 transition-all duration-500">
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={service.image}
                  alt={`Refinish PHC — ${service.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold z-10">
                  <service.icon className="w-6 h-6 text-black" />
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="font-display text-2xl mb-2 text-yellow-400">{service.title}</h3>
                <h4 className="font-display text-xl mb-3 text-white group-hover:text-yellow-400 transition-colors">
                  {service.headline}
                </h4>
                <p className="text-gray-400 mb-6">{service.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((f) => (
                    <span key={f} className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-gray-300">{f}</span>
                  ))}
                </div>
                <Link href="/booking"
                  className="inline-flex items-center gap-2 text-yellow-400 font-medium text-sm group/btn hover:gap-4 transition-all">
                  Book This Service <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
