import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Sparkles, ShoppingBag } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background — real shop photo */}
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="Refinish PHC technician machine polishing a car in Port Harcourt"
          fill priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 pt-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-up">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium text-gray-300">
              Port Harcourt's Premier Auto Care
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-none mb-6 animate-fade-up">
            <span className="text-white">MAKE YOUR CAR</span><br />
            <span className="text-gradient-gold">LOOK BRAND NEW</span><br />
            <span className="text-white">AGAIN</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed animate-fade-up">
            You deserve to drive a car that turns heads and feels fresh every day.
            We'll restore that showroom shine so you feel proud pulling up anywhere in Rivers State.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up">
            <Link href="/booking"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-gold text-black font-bold rounded-lg text-base hover:opacity-90 transition-all shadow-gold">
              Book Your Service <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="https://shop.refinishphc.com"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-yellow-400/40 text-yellow-400 font-semibold rounded-lg text-base hover:bg-yellow-400/10 transition-all">
              <ShoppingBag className="w-5 h-5" /> Shop Products
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/10 animate-fade-up">
            {[
              { value: "21+", label: "Google Reviews" },
              { value: "100%", label: "Satisfaction" },
              { value: "PHC", label: "Rivers State" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl md:text-5xl text-yellow-400">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-yellow-400 to-transparent" />
      </div>
    </section>
  )
}
