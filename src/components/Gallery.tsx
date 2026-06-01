"use client"
import Image from "next/image"
import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const transformations = [
  {
    id: 1,
    label: "Toyota Hilux — Full Respray",
    before: "/before-hilux-front.jpg",
    after: "/after-hilux.jpg",
    desc: "White to Glossy Black — complete colour change with factory finish",
  },
  {
    id: 2,
    label: "Toyota Hilux — Rear Panel",
    before: "/before-hilux-rear.jpg",
    after: "/after-hilux-side.jpg",
    desc: "Full exterior respray — zero traces of original paint",
  },
]

const workPhotos = [
  { src: "/technician-painting.jpg", caption: "Precision panel prep" },
  { src: "/service-painting.jpg", caption: "Full body oven-bake prep" },
  { src: "/painting-front.jpg", caption: "Mercedes ML respray" },
  { src: "/camaro-prep.jpg", caption: "Camaro front panel" },
  { src: "/painting-suv.jpg", caption: "SUV full respray" },
  { src: "/service-bodywork.jpg", caption: "Collision panel repair" },
]

export default function Gallery() {
  const [active, setActive] = useState<"before" | "after">("after")

  return (
    <section id="gallery" className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-yellow-400 font-medium uppercase tracking-widest text-sm">Real Results</span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 mb-6">
            BEFORE & <span className="text-gradient-gold">AFTER</span>
          </h2>
          <p className="text-gray-400 text-lg">
            These aren't stock photos. Every car you see here was worked on by our team in Port Harcourt.
          </p>
        </div>

        {/* Before/After toggle */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-xl border border-white/10 p-1 gap-1">
            <button
              onClick={() => setActive("before")}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                active === "before"
                  ? "bg-white/10 text-white"
                  : "text-gray-500 hover:text-gray-300"
              }`}>
              BEFORE
            </button>
            <button
              onClick={() => setActive("after")}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                active === "after"
                  ? "bg-gradient-gold text-black"
                  : "text-gray-500 hover:text-gray-300"
              }`}>
              AFTER ✨
            </button>
          </div>
        </div>

        {/* Transformation pairs */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {transformations.map((t) => (
            <div key={t.id} className="rounded-2xl overflow-hidden bg-card-custom border border-white/10">
              <div className="relative h-72">
                <Image
                  src={active === "before" ? t.before : t.after}
                  alt={`${active === "before" ? "Before" : "After"} — ${t.label}`}
                  fill
                  className="object-cover transition-all duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${
                  active === "after"
                    ? "bg-gradient-gold text-black"
                    : "bg-white/20 text-white backdrop-blur-sm"
                }`}>
                  {active.toUpperCase()}
                </div>
              </div>
              <div className="p-5">
                <p className="font-display text-xl text-white mb-1">{t.label}</p>
                <p className="text-gray-500 text-sm">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Work photos grid */}
        <div className="mb-10">
          <p className="text-center text-sm text-gray-600 uppercase tracking-widest mb-8">More From Our Shop</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {workPhotos.map((p, i) => (
              <div key={i} className="group relative overflow-hidden rounded-xl aspect-square">
                <Image
                  src={p.src}
                  alt={p.caption}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end">
                  <p className="text-white text-xs font-medium p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    {p.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-500 mb-6">Ready to transform your vehicle?</p>
          <Link href="/booking"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-gold text-black font-bold rounded-xl hover:opacity-90 transition-all shadow-gold">
            Book Your Transformation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
