"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

export default function OnboardingWizard() {
  const [step, setStep] = useState(1);
  const router = useRouter();

  const handleNext = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      router.push("/dashboard");
    }
  };

  const skipStep = () => {
    if (step < 4) setStep(step + 1);
    else router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[var(--color-earth-light)] flex flex-col justify-center items-center p-6 bg-cover bg-center relative font-sans">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80')] bg-cover opacity-5"></div>
      
      <div className="w-full max-w-xl bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100 z-10 relative overflow-hidden">
        
        {/* Progress Bar */}
        <div className="flex gap-2 w-full mb-10">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={`h-1.5 flex-1 rounded-full bg-gray-200 transition-all duration-500 overflow-hidden`}>
               <div className={`h-full ${step >= i ? 'bg-[var(--color-green-vibe-primary)]' : 'bg-transparent'}`}></div>
            </div>
          ))}
        </div>

        {/* Step 1: Profile */}
        {step === 1 && (
          <form onSubmit={handleNext} className="animate-in fade-in slide-in-from-right-4 duration-500">
             <h2 className="text-3xl font-bold text-[var(--color-green-vibe-dark)] mb-4">Tell us about you</h2>
             <p className="text-gray-500 mb-8">Personalize your experience by sharing a few quick details.</p>
             
             <div className="space-y-5">
               <div>
                 <label className="block text-sm font-bold text-gray-700 mb-2">Date of Birth</label>
                 <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-[var(--color-green-vibe-primary)] outline-none" required />
               </div>
               <div>
                 <label className="block text-sm font-bold text-gray-700 mb-2">Number of people in your family</label>
                 <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-[var(--color-green-vibe-primary)] text-gray-700 outline-none" required>
                    <option value="">Select size</option>
                    <option value="1">Just me (1)</option>
                    <option value="2">Couple (2)</option>
                    <option value="3-4">Small Family (3-4)</option>
                    <option value="5+">Large Family (5+)</option>
                 </select>
               </div>
             </div>
             
             <div className="flex items-center gap-4 mt-10">
                <button type="button" onClick={skipStep} className="flex-1 py-4 font-bold text-gray-500 hover:text-gray-900 border border-transparent hover:border-gray-200 rounded-full transition cursor-pointer">Skip</button>
                <button type="submit" autoFocus className="flex-1 py-4 font-bold text-white bg-[var(--color-green-vibe-primary)] hover:bg-[var(--color-green-vibe-dark)] rounded-full shadow-lg transition cursor-pointer">Continue</button>
             </div>
          </form>
        )}

        {/* Step 2: Dietary */}
        {step === 2 && (
          <form onSubmit={handleNext} className="animate-in fade-in slide-in-from-right-4 duration-500">
             <h2 className="text-3xl font-bold text-[var(--color-green-vibe-dark)] mb-4">Dietary Preferences</h2>
             <p className="text-gray-500 mb-8">Let us know what to avoid and what you love.</p>
             
             <div className="space-y-4">
                <label className="flex items-center p-4 border border-gray-100 rounded-2xl cursor-pointer hover:border-[var(--color-green-vibe-primary)] transition">
                  <input type="checkbox" className="w-5 h-5 text-[var(--color-green-vibe-primary)] rounded mr-4" />
                  <span className="font-semibold text-gray-700">Vegan Only</span>
                </label>
                <label className="flex items-center p-4 border border-gray-100 rounded-2xl cursor-pointer hover:border-[var(--color-green-vibe-primary)] transition">
                  <input type="checkbox" className="w-5 h-5 text-[var(--color-green-vibe-primary)] rounded mr-4" />
                  <span className="font-semibold text-gray-700">Gluten Allergy</span>
                </label>
                <label className="flex items-center p-4 border border-gray-100 rounded-2xl cursor-pointer hover:border-[var(--color-green-vibe-primary)] transition">
                  <input type="checkbox" className="w-5 h-5 text-[var(--color-green-vibe-primary)] rounded mr-4" />
                  <span className="font-semibold text-gray-700">Nut Allergy</span>
                </label>
                <textarea rows={3} placeholder="Any other specific instructions?" className="w-full mt-4 p-4 border border-gray-200 rounded-xl focus:ring-[var(--color-green-vibe-primary)] outline-none resize-none"></textarea>
             </div>
             
             <div className="flex items-center gap-4 mt-8">
                <button type="button" onClick={skipStep} className="flex-1 py-4 font-bold text-gray-500 hover:text-gray-900 border border-transparent hover:border-gray-200 rounded-full transition cursor-pointer">Skip</button>
                <button type="submit" autoFocus className="flex-1 py-4 font-bold text-white bg-[var(--color-green-vibe-primary)] hover:bg-[var(--color-green-vibe-dark)] rounded-full shadow-lg transition cursor-pointer">Continue</button>
             </div>
          </form>
        )}

        {/* Step 3: Address */}
        {step === 3 && (
          <form onSubmit={handleNext} className="animate-in fade-in slide-in-from-right-4 duration-500">
             <h2 className="text-3xl font-bold text-[var(--color-green-vibe-dark)] mb-4">Add Delivery Location</h2>
             <p className="text-gray-500 mb-8">Save your home or office address for quicker checkouts.</p>
             
             <div className="space-y-4">
                <input type="text" placeholder="Building, Street, Area" className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:ring-[var(--color-green-vibe-primary)] outline-none" required />
                <input type="text" placeholder="City" className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:ring-[var(--color-green-vibe-primary)] outline-none" required />
                <label className="flex items-center mt-4">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-[var(--color-green-vibe-primary)] rounded mr-3 cursor-pointer" />
                  <span className="text-sm font-semibold text-gray-700">Set as my default address</span>
                </label>
             </div>
             
             <div className="flex items-center gap-4 mt-10">
                <button type="button" onClick={skipStep} className="flex-1 py-4 font-bold text-gray-500 hover:text-gray-900 border border-transparent hover:border-gray-200 rounded-full transition cursor-pointer">Skip</button>
                <button type="submit" autoFocus className="flex-1 py-4 font-bold text-white bg-[var(--color-green-vibe-primary)] hover:bg-[var(--color-green-vibe-dark)] rounded-full shadow-lg transition cursor-pointer">Continue</button>
             </div>
          </form>
        )}

        {/* Step 4: Payments */}
        {step === 4 && (
          <form onSubmit={handleNext} className="animate-in fade-in slide-in-from-right-4 duration-500">
             <div className="flex justify-center mb-6 text-[var(--color-green-vibe-primary)]">
               <CheckCircle2 className="w-16 h-16 opacity-20" />
             </div>
             <h2 className="text-3xl font-bold text-[var(--color-green-vibe-dark)] text-center mb-4">Almost Done!</h2>
             <p className="text-gray-500 text-center mb-8">Link a payment method for seamless ordering.</p>
             
             <div className="grid grid-cols-2 gap-4 mb-6">
                <label className="border border-gray-200 p-4 rounded-xl text-center cursor-pointer hover:border-[var(--color-green-vibe-primary)] transition">
                  <input type="radio" name="pay" className="hidden" />
                  <span className="block font-bold mt-2">UPI</span>
                </label>
                <label className="border border-gray-200 p-4 rounded-xl text-center cursor-pointer hover:border-[var(--color-green-vibe-primary)] border-[var(--color-green-vibe-primary)] bg-[#f0fdf4] transition">
                  <input type="radio" name="pay" className="hidden" defaultChecked />
                  <span className="block font-bold mt-2 text-[var(--color-green-vibe-dark)]">Card</span>
                </label>
                <label className="border border-gray-200 p-4 rounded-xl text-center cursor-pointer hover:border-[var(--color-green-vibe-primary)] transition">
                  <input type="radio" name="pay" className="hidden" />
                  <span className="block font-bold mt-2">Wallet</span>
                </label>
                <label className="border border-gray-200 p-4 rounded-xl text-center cursor-pointer hover:border-[var(--color-green-vibe-primary)] transition">
                  <input type="radio" name="pay" className="hidden" />
                  <span className="block font-bold mt-2">Cash</span>
                </label>
             </div>
             
             <div className="flex items-center gap-4 mt-8">
                <button type="button" onClick={skipStep} className="flex-1 py-4 font-bold text-gray-500 hover:text-gray-900 border border-transparent hover:border-gray-200 rounded-full transition cursor-pointer">Skip</button>
                <button type="submit" autoFocus className="flex-1 py-4 font-bold text-white bg-[var(--color-green-vibe-primary)] hover:bg-[var(--color-green-vibe-dark)] rounded-full shadow-lg transition cursor-pointer">Complete Setup</button>
             </div>
          </form>
        )}

      </div>
    </div>
  );
}
