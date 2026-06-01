"use client"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  { q: "How long does a full car painting take?", a: "Our oven-baked painting process typically takes 3–5 days depending on the extent of work. We'll give you a specific timeline at inspection. We never rush quality." },
  { q: "Do I need to book in advance?", a: "Yes, we recommend booking at least 3–5 days in advance especially for painting and body work. Same-week slots are sometimes available for cleaning and detailing." },
  { q: "What is chrome delete?", a: "Chrome delete removes the shiny chrome trim on your car and replaces it with a matte or gloss black wrap. It gives your car a sleek, modern, blacked-out look that's very popular right now." },
  { q: "How much does detailing cost?", a: "Our detailing packages start from ₦25,000 for interior deep clean and ₦35,000 for exterior detail. Full detail packages start from ₦55,000. Book for an exact quote on your vehicle." },
  { q: "Do you offer a warranty on your work?", a: "Yes. All our painting work comes with a guarantee. If you notice any issues related to our workmanship within 30 days, we'll fix it at no charge." },
  { q: "Where are you located?", a: "We're based in Port Harcourt, Rivers State. Exact location details are shared upon booking confirmation. We serve the entire PHC metropolis." },
  { q: "Can I track my car's progress?", a: "Absolutely. Our system sends you updates as your vehicle moves through each stage of service. You'll know exactly where your car is at all times." },
  { q: "Do you pick up and drop off cars?", a: "We offer pickup and delivery for select services within Port Harcourt. Please mention this when booking and we'll confirm availability." },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24 bg-black">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <span className="text-yellow-400 font-medium uppercase tracking-widest text-sm">Got Questions?</span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 mb-6">
            FREQUENTLY ASKED <span className="text-gradient-gold">QUESTIONS</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i}
              className={`rounded-xl border transition-all duration-300 ${open === i ? "border-yellow-400/40 bg-card-custom" : "border-white/10 bg-card-custom hover:border-white/20"}`}>
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpen(open === i ? null : i)}>
                <span className={`font-semibold text-sm md:text-base transition-colors ${open === i ? "text-yellow-400" : "text-white"}`}>
                  {faq.q}
                </span>
                <ChevronDown className={`w-5 h-5 text-yellow-400 transition-transform flex-shrink-0 ml-4 ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-6 pb-6">
                  <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
