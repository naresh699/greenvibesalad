export default function TermsPage() {
  return (
    <div className="min-h-screen py-24 bg-gray-50/30 font-sans">
      <main className="max-w-4xl mx-auto px-6">
        <div className="bg-white p-10 md:p-20 rounded-[3rem] shadow-sm border border-gray-100">
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter uppercase italic mb-10 border-b-4 border-yellow-400 inline-block">Terms of Use</h1>
          
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-8">
            <section>
              <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tight">1. Acceptance of Terms</h2>
              <p>By accessing and using Green Vibe Salad&apos;s website and services, you agree to comply with and be bound by these Terms of Use. If you do not agree to these terms, please refrain from using our service.</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tight">2. Ordering & Delivery</h2>
              <p>Orders are subject to availability and kitchen operating hours. Delivery times are estimates and may vary based on traffic and weather conditions. We reserve the right to refuse service to any location outside our delivery zone.</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tight">3. Cancellation & Refunds</h2>
              <p>Due to the perishable nature of our products, orders can only be cancelled within 5 minutes of placement. Refunds for valid cancellations will be processed to the original payment method within 5-7 business days.</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tight">4. Health & Safety</h2>
              <p>While we take extreme care with hygiene and allergen separation, our kitchen processes nuts, dairy, and gluten. Customers with severe allergies should exercise caution and contact us before ordering.</p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tight">5. Loyalty Program</h2>
              <p>Green Points are non-transferable and have no cash value. We reserve the right to modify the points system, redemption values, or member tiers at any time.</p>
            </section>

            <div className="bg-gray-50 p-8 rounded-[2.5rem] mt-12 border border-gray-100">
               <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Legal Jurisdiction</p>
               <p className="text-lg font-black text-gray-900 uppercase italic">New Delhi, India</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
