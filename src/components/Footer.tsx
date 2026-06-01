"use client"
import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, ArrowUp, Phone, Mail, MapPin } from "lucide-react"
import { usePathname } from "next/navigation"

export default function Footer() {
  const pathname = usePathname()

  function scrollTo(id: string) {
    if (pathname !== "/") { window.location.href = `/${id}`; return }
    document.getElementById(id.replace("#", ""))?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image src="/logo2.png" alt="Refinish PHC" width={80} height={80} className="object-contain" />
              <div>
                <div className="font-display text-2xl text-gradient-gold">REFINISH</div>
                <div className="text-xs text-gray-500 leading-tight">By Pro Cleaning Solutions</div>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Auto detailing, automotive body shop, and automotive restoration services in Port Harcourt, Rivers State.
            </p>
            <div className="space-y-2 mb-6">
              <a href="tel:+2348037493709" className="flex items-center gap-2 text-sm text-gray-500 hover:text-yellow-400 transition-colors">
                <Phone className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
                +234 803 749 3709
              </a>
              <a href="mailto:info@refinishphc.com" className="flex items-center gap-2 text-sm text-yellow-400 hover:text-yellow-300 transition-colors">
                <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                info@refinishphc.com
              </a>
              <div className="flex items-start gap-2 text-sm text-gray-500">
                <MapPin className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>12B Location Close, Rumuola, Port Harcourt</span>
              </div>
            </div>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-500 hover:text-yellow-400 hover:bg-white/10 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-500 hover:text-yellow-400 hover:bg-white/10 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg text-white mb-5 tracking-wide">SERVICES</h4>
            {[
              "Car Painting",
              "Chrome Delete",
              "Deep Cleaning",
              "Detailing",
              "Body Work",
              "Ceramic Coating",
              "Auto Detailing",
              "Automotive Restoration",
            ].map((s) => (
              <Link key={s} href="/booking"
                className="block text-sm text-gray-500 hover:text-yellow-400 transition-colors mb-3">{s}</Link>
            ))}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-white mb-5 tracking-wide">QUICK LINKS</h4>
            {[
              { label: "Book a Service", href: "/booking" },
              { label: "Shop Products", href: "https://shop.refinishphc.com" },
              { label: "Services", onClick: () => scrollTo("#services") },
              { label: "Gallery", onClick: () => scrollTo("#gallery") },
              { label: "Reviews", onClick: () => scrollTo("#testimonials") },
              { label: "FAQ", onClick: () => scrollTo("#faq") },
              { label: "Contact & Location", onClick: () => scrollTo("#contact") },
            ].map((l) =>
              l.href ? (
                <Link key={l.label} href={l.href}
                  className="block text-sm text-gray-500 hover:text-yellow-400 transition-colors mb-3">{l.label}</Link>
              ) : (
                <button key={l.label} onClick={l.onClick}
                  className="block text-sm text-gray-500 hover:text-yellow-400 transition-colors mb-3 text-left w-full">{l.label}</button>
              )
            )}
          </div>

          {/* Location */}
          <div>
            <h4 className="font-display text-lg text-white mb-5 tracking-wide">LOCATION</h4>
            <p className="text-white font-medium text-sm mb-1">12B Location Close</p>
            <p className="text-gray-500 text-sm mb-1">Rumuola, Port Harcourt</p>
            <p className="text-gray-500 text-sm mb-1">Rivers State, Nigeria 500272</p>
            <a
              href="https://maps.google.com/?q=Rumuola+Port+Harcourt+Rivers+State+Nigeria"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-yellow-400 text-xs mt-3 hover:text-yellow-300 transition-colors">
              <MapPin className="w-3 h-3" /> Get Directions →
            </a>

            <div className="mt-8">
              <h4 className="font-display text-lg text-white mb-3 tracking-wide">HOURS</h4>
              <p className="text-gray-500 text-sm">Mon – Saturday</p>
              <p className="text-yellow-400 text-sm font-medium">8:00am – 6:00pm</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Refinish PHC by Pro Cleaning Solutions. All rights reserved.
            </p>
            <p className="text-gray-700 text-xs mt-1">
              Auto Detailing · Automotive Body Shop · Automotive Restoration · Port Harcourt, Nigeria
            </p>
          </div>
          <div className="flex items-center gap-6">
            <p className="text-gray-700 text-xs">
              Built by{" "}
              <a href="https://jktl.com.ng" target="_blank" rel="noopener noreferrer"
                className="text-gray-600 hover:text-yellow-400 transition-colors">JK Technology Limited</a>
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-500 hover:text-yellow-400 hover:bg-white/10 transition-all">
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
