export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-24 bg-gray-50/30 font-sans">
      <main className="max-w-4xl mx-auto px-6">
        <div className="bg-white p-10 md:p-20 rounded-[3rem] shadow-sm border border-gray-100">
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter uppercase italic mb-10 border-b-4 border-[var(--color-green-vibe-primary)] inline-block">Privacy Policy</h1>
          
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-8">
            <section>
              <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tight">1. Data Collection</h2>
              <p>At Green Vibe, we collect only what is necessary to serve you the freshest salads. This includes your name, delivery address, phone number, and email. We use industry-standard encryption for all data transmissions.</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tight">2. How We Use Your Data</h2>
              <p>Your information is used to process orders, provide live tracking updates via WhatsApp/SMS, and personalize your menu recommendations. We do not sell or rent your personal information to third parties.</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tight">3. Cookies & Tracking</h2>
              <p>We use cookies to remember your preferences and keep you logged in. This helps us provide a seamless experience across multiple visits. You can disable cookies in your browser settings, though some features may not function correctly.</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tight">4. Security</h2>
              <p>We implement a variety of security measures to maintain the safety of your personal information. Your sensitive credit card or banking information is never stored on our servers; it is processed through secure, PCI-compliant payment gateways.</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tight">5. Your Rights</h2>
              <p>You have the right to access, correct, or delete your personal data at any time. You can manage these settings directly in your dashboard profile or by contacting our privacy officer.</p>
            </section>

            <div className="bg-gray-50 p-8 rounded-[2rem] mt-12 border border-gray-100">
               <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Last Updated</p>
               <p className="text-lg font-black text-gray-900 uppercase italic">April 2, 2026</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
