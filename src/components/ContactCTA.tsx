import Link from "next/link"
import { Phone, Mail, MapPin, ArrowRight, Calendar, ShoppingBag, Clock } from "lucide-react"

export default function ContactCTA() {
  return (
    <section id="contact" className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        {/* Main CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-yellow-400/10 via-transparent to-yellow-400/5 border border-yellow-400/20 p-12 md:p-16 mb-16 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.08),transparent_70%)]" />
          <div className="relative">
            <h2 className="font-display text-5xl md:text-7xl mb-6">
              READY TO MAKE YOUR<br />
              <span className="text-gradient-gold">CAR THE HERO?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              Don't let your car tell a sorry story. Book today and drive a car that commands respect on every Port Harcourt road.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-gold text-black font-bold rounded-xl text-base hover:opacity-90 transition-all shadow-gold">
                <Calendar className="w-5 h-5" /> Book a Service <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="https://shop.refinishphc.com"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-yellow-400/40 text-yellow-400 font-semibold rounded-xl text-base hover:bg-yellow-400/10 transition-all">
                <ShoppingBag className="w-5 h-5" /> Browse Our Shop
              </Link>
            </div>
          </div>
        </div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <a href="tel:+2348037493709"
            className="group flex flex-col items-center text-center p-8 rounded-2xl bg-card-custom border border-white/10 hover:border-yellow-400/40 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-5 shadow-gold group-hover:scale-110 transition-transform">
              <Phone className="w-7 h-7 text-black" />
            </div>
            <h3 className="font-display text-2xl text-white mb-1">Call Us</h3>
            <p className="font-semibold text-yellow-400 mb-1">+234 803 749 3709</p>
            <p className="text-gray-500 text-sm">Mon–Sat, 8am–6pm</p>
          </a>

          <a href="mailto:info@refinishphc.com"
            className="group flex flex-col items-center text-center p-8 rounded-2xl bg-card-custom border border-white/10 hover:border-yellow-400/40 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-5 shadow-gold group-hover:scale-110 transition-transform">
              <Mail className="w-7 h-7 text-black" />
            </div>
            <h3 className="font-display text-2xl text-white mb-1">Email Us</h3>
            <p className="font-semibold text-yellow-400 mb-1">info@refinishphc.com</p>
            <p className="text-gray-500 text-sm">We reply within 24 hours</p>
          </a>

          <div className="group flex flex-col items-center text-center p-8 rounded-2xl bg-card-custom border border-white/10 hover:border-yellow-400/40 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-5 shadow-gold group-hover:scale-110 transition-transform">
              <Clock className="w-7 h-7 text-black" />
            </div>
            <h3 className="font-display text-2xl text-white mb-1">Hours</h3>
            <p className="font-semibold text-yellow-400 mb-1">Mon – Saturday</p>
            <p className="text-gray-500 text-sm">8:00am – 6:00pm</p>
          </div>
        </div>

        {/* Location + Map */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Address card */}
          <div className="rounded-2xl bg-card-custom border border-white/10 p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-black" />
                </div>
                <h3 className="font-display text-2xl text-white">Find Us</h3>
              </div>

              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">Address</p>
                  <p className="text-white font-medium">12B Location Close, Rumuola</p>
                  <p className="text-gray-400">Port Harcourt, Rivers State</p>
                  <p className="text-gray-400">Nigeria 500272</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">Phone</p>
                  <a href="tel:+2348037493709" className="text-yellow-400 font-medium hover:text-yellow-300 transition-colors">
                    +234 803 749 3709
                  </a>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">Services</p>
                  <div className="flex flex-wrap gap-2">
                    {["Auto Detailing", "Automotive Body Shop", "Automotive Restoration"].map((s) => (
                      <span key={s} className="text-xs px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=12B+Location+Close+Rumuola+Port+Harcourt+Nigeria"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-yellow-400/40 text-yellow-400 rounded-xl text-sm font-medium hover:bg-yellow-400/10 transition-all">
              <MapPin className="w-4 h-4" /> Get Directions
            </a>
          </div>

          {/* Google Map embed */}
          <div className="rounded-2xl overflow-hidden border border-white/10 min-h-[380px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.0!2d7.0134!3d4.8156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwNDgnNTYuMiJOIDfCsDAwJzQ4LjIiRQ!5e0!3m2!1sen!2sng!4v1&markers=color:red%7Clabel:R%7C4.8156,7.0134&q=Rumuola,Port+Harcourt,Rivers+State,Nigeria"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "380px", filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Refinish PHC Location — 12B Location Close, Rumuola, Port Harcourt"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
