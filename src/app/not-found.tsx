import Link from "next/link"

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="font-display text-9xl text-yellow-400 mb-4">404</div>
        <h1 className="font-display text-4xl text-white mb-4">PAGE NOT FOUND</h1>
        <p className="text-gray-500 mb-8">This page doesn't exist. Let's get you back on track.</p>
        <Link href="/" className="px-6 py-3 bg-gradient-gold text-black font-bold rounded-xl">
          Back to Home
        </Link>
      </div>
    </main>
  )
}
