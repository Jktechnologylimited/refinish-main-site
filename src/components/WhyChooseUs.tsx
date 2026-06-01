import Image from "next/image"
import { Shield, Clock, Star, Wrench, Award, MapPin } from "lucide-react"

const reasons = [
  { icon: Award, title: "Oven-Baked Painting", desc: "Factory-quality finish with no traces of old paint — fully baked, fully perfect." },
  { icon: Star, title: "21+ Google Reviews", desc: "Real customers, real results. Port Harcourt trusts us with their cars." },
  { icon: Shield, title: "100% Satisfaction", desc: "We don't consider a job done until you're completely happy with the result." },
  { icon: Clock, title: "On-Time Delivery", desc: "We respect your schedule. Your car is ready when we say it will be." },
  { icon: Wrench, title: "Expert Technicians", desc: "Trained professionals in Refinish uniform who treat every car like it's their own." },
  { icon: MapPin, title: "Port Harcourt Based", desc: "Proudly serving Rivers State — we know what PHC roads do to your car." },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left — real team photo */}
          <div className="relative">
            <div className="relative h-[500px] rounded-3xl overflow-hidden">
              <Image
                src="/technician-painting.jpg"
                alt="Refinish PHC technician at work on a vehicle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-6 text-center shadow-gold">
              <div className="font-display text-5xl text-yellow-400">100%</div>
              <div className="text-sm text-gray-400 mt-1">Satisfaction Rate</div>
            </div>
          </div>

          {/* Right — text */}
          <div>
            <span className="text-yellow-400 font-medium uppercase tracking-widest text-sm">Our Promise</span>
            <h2 className="font-display text-5xl md:text-6xl mt-4 mb-6">
              WHY CHOOSE <span className="text-gradient-gold">REFINISH</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We don't just fix cars. We restore pride. Every vehicle that comes to us gets treated with the same level of care — whether it's a quick detail or a full oven-baked respray.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reasons.slice(0, 4).map((r) => (
                <div key={r.title} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="w-8 h-8 rounded-lg bg-yellow-400/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <r.icon className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{r.title}</p>
                    <p className="text-gray-500 text-xs mt-1 leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom stats row */}
        <div className="grid md:grid-cols-3 gap-6">
          {reasons.slice(4).map((r) => (
            <div key={r.title}
              className="group p-6 rounded-2xl bg-card-custom border border-white/10 hover:border-yellow-400/40 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-5 shadow-gold">
                <r.icon className="w-6 h-6 text-black" />
              </div>
              <h3 className="font-display text-2xl text-white mb-2 group-hover:text-yellow-400 transition-colors">
                {r.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
