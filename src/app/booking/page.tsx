import BookingForm from "@/components/BookingForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Book a Service — Refinish PHC",
  description: "Book your car detailing, painting, chrome delete, or body work service in Port Harcourt. Fast, easy booking.",
}

export default function BookingPage() {
  return (
    <main className="min-h-screen py-32 bg-gradient-dark">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <span className="text-yellow-400 font-medium uppercase tracking-widest text-sm">Get Started</span>
          <h1 className="font-display text-5xl md:text-6xl mt-4 mb-4">
            BOOK YOUR <span className="text-gradient-gold">SERVICE</span>
          </h1>
          <p className="text-gray-400">
            Fill in your details below and our team will confirm your booking within a few hours.
            A deposit may be required for some services.
          </p>
        </div>
        <BookingForm />
      </div>
    </main>
  )
}
