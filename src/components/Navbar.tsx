"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import ChristmasTree from "@/components/ChristmasTree"
import { Menu, X, Calendar } from "lucide-react"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function scrollTo(id: string) {
    setOpen(false)
    if (pathname !== "/") { window.location.href = `/${id}`; return }
    document.getElementById(id.replace("#", ""))?.scrollIntoView({ behavior: "smooth" })
  }

  const links = [
    { href: "#services", label: "Services" },
    { href: "#testimonials", label: "Reviews" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass py-3" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo2.png" alt="Refinish PHC" width={90} height={90} className="object-contain" />
            <ChristmasTree size={32} />
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <button key={l.href} onClick={() => scrollTo(l.href)}
                className="text-sm font-medium text-gray-400 hover:text-yellow-400 transition-colors uppercase tracking-wider">
                {l.label}
              </button>
            ))}
            <Link href="/booking"
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-gold text-black font-semibold rounded-lg text-sm hover:opacity-90 transition-opacity">
              <Calendar className="w-4 h-4" /> Book Now
            </Link>
          </div>

          <button className="md:hidden text-white p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden glass mx-4 mt-3 rounded-xl p-6">
            <div className="flex flex-col gap-4">
              {links.map((l) => (
                <button key={l.href} onClick={() => scrollTo(l.href)}
                  className="text-lg font-medium text-gray-300 hover:text-yellow-400 transition-colors py-1 text-left">
                  {l.label}
                </button>
              ))}
              <Link href="/booking" onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-gold text-black font-bold rounded-lg mt-2">
                <Calendar className="w-4 h-4" /> Book Now
              </Link>
              <Link href="https://shop.refinishphc.com" onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 px-5 py-3 border border-yellow-400/40 text-yellow-400 font-medium rounded-lg text-sm">
                Shop Products
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
