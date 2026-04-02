"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItemProps {
  question: string;
  answer: string;
}

function FaqItem({ question, answer }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 md:p-8 flex items-center justify-between text-left hover:bg-gray-50/50 transition-colors"
      >
        <h3 className="font-black text-lg md:text-xl text-gray-900 tracking-tight pr-8 italic uppercase">{question}</h3>
        <div className={`p-2 rounded-full bg-gray-50 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[var(--color-green-vibe-primary)] text-white' : ''}`}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
        <div className="p-6 md:p-8 pt-0 text-gray-500 font-medium leading-relaxed border-t border-gray-50">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default function FaqPage() {
  const faqs = [
    {
      question: "Where do your ingredients come from?",
      answer: "We source 90% of our ingredients directly from local, organic-certified farms within a 50-mile radius of our central kitchen. This ensures maximum freshness and supports local agriculture. Our greens are harvested at dawn and arrive in our kitchen by noon."
    },
    {
      question: "Do you have vegan and gluten-free options?",
      answer: "Absolutely! More than half of our menu is fully plant-based, and most other items can be customized to be vegan. All our salads are naturally gluten-free if you opt out of croutons or bread sides. We clearly mark allergens on our digital menu."
    },
    {
      question: "How much is the delivery fee?",
      answer: "Delivery is flat ₹50 for orders below ₹500. However, we offer free delivery on all orders above ₹500! We believe healthy food should be accessible, so we keep our delivery costs as low as possible."
    },
    {
      question: "Can I schedule my orders in advance?",
      answer: "Yes, you can schedule orders up to 7 days in advance. Simply select the 'Schedule' option in the header or during checkout. This is perfect for meal planning or ensuring your office lunch arrives exactly when you need it."
    },
    {
      question: "What is your cancellation policy?",
      answer: "Since we use fresh ingredients, you can cancel your order within 5 minutes of placing it for a full refund. After that, our chefs start preparing your meal, and cancellations may not be possible or may incur a fee."
    },
    {
      question: "How do I join the Green Vibe WhatsApp community?",
      answer: "You can join our healthy chat group by clicking the link in our footer. We share daily health tips, exclusive promo codes, and early access to new seasonal menu items. It's a great place to stay motivated on your wellness journey!"
    }
  ];

  return (
    <div className="min-h-screen py-20 bg-gray-50/30 font-sans">
      <main className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-[var(--color-green-vibe-dark)] mb-6 tracking-tighter italic uppercase">FAQs</h1>
          <p className="text-gray-500 text-lg font-medium">Everything you need to know about the Green Vibe revolution.</p>
        </div>
        
        <div className="space-y-4">
           {faqs.map((faq, index) => (
             <FaqItem key={index} question={faq.question} answer={faq.answer} />
           ))}
        </div>

        <div className="mt-20 bg-[var(--color-green-vibe-dark)] rounded-[3rem] p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80')] bg-cover opacity-10"></div>
           <div className="relative z-10">
             <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tighter italic uppercase">Still have questions?</h2>
             <p className="text-green-100 mb-10 font-medium">We&apos;re here to help you live your most vibrant life.</p>
             <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <a href="mailto:hello@greenvibesalad.com" className="bg-white text-[var(--color-green-vibe-dark)] px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] hover:text-white transition-all shadow-lg">Email Us</a>
                <a href="tel:+919899912259" className="text-white border-2 border-white/30 px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-white/10 transition-all">Call Support</a>
             </div>
           </div>
        </div>
      </main>
    </div>
  );
}
