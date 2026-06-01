import { Star } from "lucide-react"

const testimonials = [
  { name: "Chukwuemeka A.", role: "Toyota Camry Owner", rating: 5, text: "Refinish completely transformed my car. The painting job was immaculate — looked better than when I bought it. No traces of the old scratches at all!" },
  { name: "Blessing O.", role: "Honda CR-V Owner", rating: 5, text: "The chrome delete they did on my car is absolutely stunning. People stop me on the road to ask who did it. Highly recommend Refinish PHC." },
  { name: "Ibrahim K.", role: "Mercedes C300 Owner", rating: 5, text: "I was skeptical at first, but the deep cleaning was thorough beyond expectation. My interior looks brand new. Professional team, on-time delivery." },
  { name: "Ngozi E.", role: "Lexus RX Owner", rating: 5, text: "After a minor collision, my car looked terrible. Refinish restored it perfectly. The body work is flawless — you'd never know it was damaged." },
  { name: "Tunde B.", role: "Ford Explorer Owner", rating: 5, text: "Best detailing service in Port Harcourt without question. The attention to detail is incredible. My car smells fresh and looks showroom quality." },
  { name: "Amaka U.", role: "Toyota Highlander Owner", rating: 5, text: "Used Refinish for oven-baked painting after a respray and the finish is absolutely factory quality. Worth every naira." },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-dark overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-yellow-400 font-medium uppercase tracking-widest text-sm">Customer Stories</span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 mb-6">
            WHAT OUR <span className="text-gradient-gold">CUSTOMERS SAY</span>
          </h2>
          <p className="text-gray-400 text-lg">
            21+ five-star Google reviews. Real cars. Real results. Real customers from Port Harcourt.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="p-6 rounded-2xl bg-card-custom border border-white/10 hover:border-yellow-400/30 transition-all duration-300 flex flex-col">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center font-bold text-black text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google rating */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-full">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
            </div>
            <span className="font-bold text-white">4.9</span>
            <span className="text-gray-400 text-sm">on Google · 21+ Reviews</span>
          </div>
        </div>
      </div>
    </section>
  )
}
