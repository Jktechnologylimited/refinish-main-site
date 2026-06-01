import Link from "next/link"
import { CheckCircle, Calendar, ArrowRight } from "lucide-react"

export default function BookingSuccessPage() {
  return (
    <main className="min-h-screen flex items-center justify-center py-32 bg-gradient-dark">
      <div className="container mx-auto px-4 max-w-lg text-center">
        <div className="w-20 h-20 rounded-full bg-green-400/10 border border-green-400/30 flex items-center justify-center mx-auto mb-8">
          <CheckCircle className="w-10 h-10 text-green-400" />
        </div>

        <h1 className="font-display text-5xl text-white mb-4">
          BOOKING <span className="text-gradient-gold">RECEIVED!</span>
        </h1>

        <p className="text-gray-400 text-lg mb-4 leading-relaxed">
          Thank you for booking with Refinish PHC. Our team will review your request and confirm your appointment shortly.
        </p>

        <div className="bg-yellow-400/5 border border-yellow-400/20 rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-center gap-3 text-yellow-400 mb-3">
            <Calendar className="w-5 h-5" />
            <span className="font-semibold">What happens next?</span>
          </div>
          <ul className="text-gray-400 text-sm space-y-2 text-left">
            <li className="flex items-start gap-2"><span className="text-yellow-400 mt-0.5">→</span>We'll confirm your booking via phone/email</li>
            <li className="flex items-start gap-2"><span className="text-yellow-400 mt-0.5">→</span>We'll discuss deposit requirements if applicable</li>
            <li className="flex items-start gap-2"><span className="text-yellow-400 mt-0.5">→</span>You'll get updates as your vehicle moves through each stage</li>
            <li className="flex items-start gap-2"><span className="text-yellow-400 mt-0.5">→</span>We'll notify you when your car is ready</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/"
            className="px-6 py-3 border border-white/10 text-gray-400 rounded-xl text-sm font-medium hover:border-white/20 transition-all">
            Back to Home
          </Link>
          <Link href="https://shop.refinishphc.com"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-gold text-black font-bold rounded-xl text-sm hover:opacity-90 transition-all">
            Browse Our Shop <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  )
}
