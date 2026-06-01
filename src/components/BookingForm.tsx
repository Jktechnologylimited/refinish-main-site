"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"
import { Calendar, Car, User, Loader2, ChevronRight, ChevronLeft } from "lucide-react"

const SERVICES = [
  { value: "INTERIOR_DETAIL", label: "Interior Deep Clean", price: 25000 },
  { value: "EXTERIOR_DETAIL", label: "Exterior Detail & Polish", price: 35000 },
  { value: "FULL_DETAIL", label: "Full Detail Package", price: 55000 },
  { value: "CERAMIC_COATING", label: "Ceramic Coating", price: 150000 },
  { value: "CAR_PAINTING", label: "Car Painting (Oven-Baked)", price: 350000 },
  { value: "CHROME_DELETE", label: "Chrome Delete", price: 120000 },
  { value: "BODY_WORK", label: "Body Work", price: 0 },
  { value: "CUSTOM", label: "Other (Describe in notes)", price: 0 },
]

const NIGERIA_STATES = [
  "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno",
  "Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT – Abuja","Gombe",
  "Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos",
  "Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto",
  "Taraba","Yobe","Zamfara",
]

const ADMIN_API = process.env.NEXT_PUBLIC_ADMIN_API_URL || "https://admin.refinishphc.com"

const inp = "w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 outline-none focus:border-yellow-400/50 transition-colors"
const lbl = "block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider"

export default function BookingForm() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    // Step 1 — Service
    serviceType: "",
    serviceName: "",
    servicePrice: 0,
    scheduledDate: "",
    scheduledTime: "09:00",
    customerNotes: "",
    // Step 2 — Vehicle
    carMake: "",
    carModel: "",
    carYear: "",
    carColour: "",
    carPlate: "",
    // Step 3 — Contact
    customerName: "",
    customerEmail: "",
    customerPhone: "",
  })

  function update(k: string, v: string | number) {
    setForm(f => ({ ...f, [k]: v }))
  }

  function selectService(svc: typeof SERVICES[0]) {
    setForm(f => ({ ...f, serviceType: svc.value, serviceName: svc.label, servicePrice: svc.price }))
  }

  // Minimum date = tomorrow
  const minDate = new Date()
  minDate.setDate(minDate.getDate() + 1)
  const minDateStr = minDate.toISOString().split("T")[0]

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.customerName || !form.customerPhone || !form.carMake || !form.carModel) {
      toast.error("Please fill in all required fields")
      return
    }
    setLoading(true)
    try {
      const scheduledDate = new Date(`${form.scheduledDate}T${form.scheduledTime}:00`)
      const res = await fetch(`${ADMIN_API}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.customerName,
          customerEmail: form.customerEmail || undefined,
          customerPhone: form.customerPhone,
          carMake: form.carMake,
          carModel: form.carModel,
          carYear: form.carYear || undefined,
          carColour: form.carColour || undefined,
          carPlate: form.carPlate || undefined,
          serviceType: form.serviceType || "CUSTOM",
          serviceName: form.serviceName || "Custom Service",
          servicePrice: form.servicePrice || 0,
          scheduledDate: scheduledDate.toISOString(),
          customerNotes: form.customerNotes || undefined,
          depositAmount: 0,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error || "Booking failed")
      router.push("/booking/success")
    } catch (err: any) {
      toast.error(err.message || "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-card-custom rounded-3xl border border-white/10 overflow-hidden">
      {/* Step indicator */}
      <div className="flex border-b border-white/10">
        {[
          { n: 1, label: "Service" },
          { n: 2, label: "Vehicle" },
          { n: 3, label: "Contact" },
        ].map((s) => (
          <div key={s.n} className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors ${
            step === s.n ? "text-yellow-400 border-b-2 border-yellow-400" :
            step > s.n ? "text-green-400" : "text-gray-600"
          }`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              step === s.n ? "bg-yellow-400 text-black" :
              step > s.n ? "bg-green-400 text-black" : "bg-white/10 text-gray-500"
            }`}>{step > s.n ? "✓" : s.n}</div>
            <span className="hidden sm:block">{s.label}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="p-8">
          {/* Step 1: Service */}
          {step === 1 && (
            <div>
              <h2 className="font-display text-3xl text-white mb-2">Choose Your Service</h2>
              <p className="text-gray-500 text-sm mb-8">Select the service you need. Prices are starting rates — exact quote given after inspection.</p>

              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {SERVICES.map((svc) => (
                  <button key={svc.value} type="button" onClick={() => selectService(svc)}
                    className={`text-left p-4 rounded-xl border transition-all ${
                      form.serviceType === svc.value
                        ? "border-yellow-400 bg-yellow-400/10"
                        : "border-white/10 bg-black/20 hover:border-white/20"
                    }`}>
                    <div className="font-semibold text-sm text-white mb-1">{svc.label}</div>
                    <div className="text-xs text-gray-500">
                      {svc.price > 0 ? `From ₦${svc.price.toLocaleString()}` : "Quote on inspection"}
                    </div>
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className={lbl}>Preferred Date *</label>
                  <input type="date" value={form.scheduledDate} min={minDateStr}
                    onChange={e => update("scheduledDate", e.target.value)}
                    required className={inp} />
                </div>
                <div>
                  <label className={lbl}>Preferred Time</label>
                  <select value={form.scheduledTime} onChange={e => update("scheduledTime", e.target.value)} className={inp}>
                    {["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00"].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={lbl}>Additional Notes</label>
                <textarea value={form.customerNotes} onChange={e => update("customerNotes", e.target.value)}
                  rows={3} placeholder="Describe any specific issues, requests, or questions..."
                  className={`${inp} resize-none`} />
              </div>
            </div>
          )}

          {/* Step 2: Vehicle */}
          {step === 2 && (
            <div>
              <h2 className="font-display text-3xl text-white mb-2">Your Vehicle</h2>
              <p className="text-gray-500 text-sm mb-8">Tell us about your car so we can prepare properly.</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={lbl}>Car Make *</label>
                  <input value={form.carMake} onChange={e => update("carMake", e.target.value)}
                    required placeholder="e.g. Toyota, Honda, Mercedes" className={inp} />
                </div>
                <div>
                  <label className={lbl}>Car Model *</label>
                  <input value={form.carModel} onChange={e => update("carModel", e.target.value)}
                    required placeholder="e.g. Camry, Civic, C300" className={inp} />
                </div>
                <div>
                  <label className={lbl}>Year</label>
                  <input value={form.carYear} onChange={e => update("carYear", e.target.value)}
                    placeholder="e.g. 2019" className={inp} />
                </div>
                <div>
                  <label className={lbl}>Colour</label>
                  <input value={form.carColour} onChange={e => update("carColour", e.target.value)}
                    placeholder="e.g. Black, White, Silver" className={inp} />
                </div>
                <div className="sm:col-span-2">
                  <label className={lbl}>Plate Number</label>
                  <input value={form.carPlate} onChange={e => update("carPlate", e.target.value)}
                    placeholder="e.g. RSH 123 AA" className={inp} />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contact */}
          {step === 3 && (
            <div>
              <h2 className="font-display text-3xl text-white mb-2">Your Contact Details</h2>
              <p className="text-gray-500 text-sm mb-8">We'll use these to confirm your booking and send updates.</p>

              <div className="flex flex-col gap-4">
                <div>
                  <label className={lbl}>Full Name *</label>
                  <input value={form.customerName} onChange={e => update("customerName", e.target.value)}
                    required placeholder="Your full name" className={inp} />
                </div>
                <div>
                  <label className={lbl}>Phone Number *</label>
                  <input type="tel" value={form.customerPhone} onChange={e => update("customerPhone", e.target.value)}
                    required placeholder="08012345678" className={inp} />
                </div>
                <div>
                  <label className={lbl}>Email Address</label>
                  <input type="email" value={form.customerEmail} onChange={e => update("customerEmail", e.target.value)}
                    placeholder="your@email.com (optional)" className={inp} />
                  <p className="text-xs text-gray-600 mt-2">
                    Optional but recommended — we'll send your booking confirmation here.
                  </p>
                </div>
              </div>

              {/* Summary */}
              {form.serviceType && (
                <div className="mt-8 p-4 rounded-xl bg-yellow-400/5 border border-yellow-400/20">
                  <p className="text-xs text-yellow-400 font-medium uppercase tracking-wider mb-3">Booking Summary</p>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Service</span>
                      <span className="text-white font-medium">{form.serviceName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Vehicle</span>
                      <span className="text-white">{form.carMake} {form.carModel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Date</span>
                      <span className="text-white">{form.scheduledDate} at {form.scheduledTime}</span>
                    </div>
                    {form.servicePrice > 0 && (
                      <div className="flex justify-between pt-2 border-t border-white/10">
                        <span className="text-gray-500">Starting from</span>
                        <span className="text-yellow-400 font-bold">₦{form.servicePrice.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center px-8 py-6 border-t border-white/10">
          {step > 1 ? (
            <button type="button" onClick={() => setStep(s => s - 1)}
              className="flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 text-sm font-medium hover:border-white/20 transition-all">
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          ) : <div />}

          {step < 3 ? (
            <button type="button"
              onClick={() => {
                if (step === 1 && !form.serviceType) { toast.error("Please select a service"); return }
                if (step === 1 && !form.scheduledDate) { toast.error("Please select a date"); return }
                if (step === 2 && (!form.carMake || !form.carModel)) { toast.error("Please enter car make and model"); return }
                setStep(s => s + 1)
              }}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-gold text-black font-bold rounded-xl text-sm hover:opacity-90 transition-all">
              Continue <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button type="submit" disabled={loading}
              className={`flex items-center gap-2 px-8 py-3 font-bold rounded-xl text-sm transition-all ${
                loading ? "bg-yellow-400/50 text-black/50 cursor-not-allowed" : "bg-gradient-gold text-black hover:opacity-90 shadow-gold"
              }`}>
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</> : "Confirm Booking ✓"}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
