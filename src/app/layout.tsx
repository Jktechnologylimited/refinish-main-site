import type { Metadata, Viewport } from "next"
import "./globals.css"
import { Toaster } from "react-hot-toast"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Refinish PHC — Auto Detailing & Car Painting Port Harcourt",
  description: "Port Harcourt's premier auto detailing, automotive body shop, and automotive restoration service. Located at 12B Location Close, Rumuola. Call +234 803 749 3709.",
  keywords: [
    "auto detailing Port Harcourt",
    "car painting PHC",
    "automotive body shop Port Harcourt",
    "chrome delete",
    "ceramic coating",
    "automotive restoration Port Harcourt",
    "car detailing Rumuola",
    "Refinish PHC",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Refinish PHC",
    url: "https://refinishphc.com",
    images: [{ url: "/og.jpg" }],
  },
  other: {
    "geo.region": "NG-RI",
    "geo.placename": "Port Harcourt",
    "geo.position": "4.8156;7.0134",
    "ICBM": "4.8156, 7.0134",
  },
}

export const viewport: Viewport = {
  themeColor: "#f59e0b",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Local business structured data for Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              "name": "Refinish PHC by Pro Cleaning Solutions",
              "description": "Auto detailing, automotive body shop, and automotive restoration service in Port Harcourt, Nigeria.",
              "url": "https://refinishphc.com",
              "telephone": "+2348037493709",
              "email": "info@refinishphc.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "12B Location Close, Rumuola",
                "addressLocality": "Port Harcourt",
                "addressRegion": "Rivers State",
                "postalCode": "500272",
                "addressCountry": "NG"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 4.8156,
                "longitude": 7.0134
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
                  "opens": "08:00",
                  "closes": "18:00"
                }
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Auto Care Services",
                "itemListElement": [
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Auto Detailing" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Car Painting" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Chrome Delete" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Body Work & Collision Repair" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Automotive Restoration" } },
                ]
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "21"
              }
            })
          }}
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: { background: "#111", color: "#f0f0f0", border: "1px solid #222", borderRadius: 8, fontSize: 13 },
            success: { iconTheme: { primary: "#f59e0b", secondary: "#111" } },
          }}
        />
      </body>
    </html>
  )
}
