"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Leaf, Heart, Sun, Wind } from "lucide-react";
import { mockProducts } from "@/lib/data/mockProducts";
import ProductCard from "@/components/storefront/ProductCard";
import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { name: "Salads", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80" },
  { name: "Sandwiches", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80" },
  { name: "Pita Pockets", img: "https://images.unsplash.com/photo-1577906096429-f73c2c312435?auto=format&fit=crop&w=400&q=80" },
  { name: "Warm Grain Bowls", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80" },
  { name: "Nourish Bowls", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80" },
  { name: "Oatmeal Bowls", img: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=400&q=80" },
  { name: "Soups", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=400&q=80" },
  { name: "Beverages", img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=400&q=80" },
  { name: "Desserts", img: "https://images.unsplash.com/photo-1563805042-7684c8e9e533?auto=format&fit=crop&w=400&q=80" },
  { name: "Spreads", img: "https://images.unsplash.com/photo-1573333515743-55cb47beacf8?auto=format&fit=crop&w=400&q=80" },
];

const heroSlides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=2000&q=80",
    title: "Fresh & Vibrant",
    subtitle: "Farm-to-Table Goodness",
    description: "Organic greens, handpicked ingredients delivered to your door.",
    cta: "Explore Menu",
    color: "from-green-900/80"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=2000&q=80",
    title: "Eat Clean, Live Bright",
    subtitle: "100% Plant-Based Power",
    description: "Nutrient-rich salads crafted for your wellness journey.",
    cta: "Order Now",
    color: "from-emerald-900/80"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=2000&q=80",
    title: "Nature's Bounty",
    subtitle: "Vegan & Vegetarian Delights",
    description: "Every bite is a celebration of nature's finest produce.",
    cta: "View Collection",
    color: "from-teal-900/80"
  }
];

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white min-h-screen font-sans">
      <main className="max-w-[1440px] mx-auto px-4 md:px-10 py-12">
        
        {/* SLIDING HERO BANNER */}
        <section className="mb-16 relative">
          <div className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <Image
                  src={heroSlides[currentSlide].image}
                  alt={heroSlides[currentSlide].title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${heroSlides[currentSlide].color} via-black/30 to-transparent`} />
              </motion.div>
            </AnimatePresence>

            {/* Slide Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${idx === currentSlide ? 'bg-white w-8' : 'bg-white/40 hover:bg-white/60'}`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button 
              onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all z-20"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all z-20"
            >
              <ArrowRight className="w-6 h-6" />
            </button>

            {/* Hero Content */}
            <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-20 z-10">
              <motion.div
                key={`content-${currentSlide}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="max-w-3xl"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Leaf className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-black uppercase tracking-widest text-sm">{heroSlides[currentSlide].subtitle}</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter leading-[0.9] mb-4 drop-shadow-lg">
                  {heroSlides[currentSlide].title}
                </h1>
                <p className="text-white/90 text-lg md:text-xl font-medium mb-8 max-w-xl drop-shadow-md">
                  {heroSlides[currentSlide].description}
                </p>
                <Link href="/menu" className="inline-flex items-center gap-3 bg-green-500 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-green-400 transition-all shadow-xl shadow-green-500/30 hover:scale-105">
                  {heroSlides[currentSlide].cta} <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-20 right-20 hidden md:block opacity-20">
              <Leaf className="w-32 h-32 text-green-300" />
            </div>
            <div className="absolute bottom-32 left-16 hidden md:block opacity-20">
              <Sun className="w-24 h-24 text-yellow-200" />
            </div>
          </div>
        </section>

        {/* CATEGORIES FOR YOU */}
        <section className="mb-20 px-4 md:px-10">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tighter uppercase italic">Categories For You</h2>
            <div className="h-1 flex-1 bg-gray-100 rounded-full"></div>
          </div>
          <div className="flex overflow-x-auto pb-6 pt-2 hide-scrollbar gap-6 md:gap-10 snap-x snap-mandatory">
            {categories.map((cat) => (
               <Link href={`/menu`} key={cat.name} className="flex flex-col items-center gap-4 min-w-[100px] md:min-w-[130px] group cursor-pointer snap-start">
                 <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-gray-50 shadow-sm group-hover:border-[var(--color-green-vibe-primary)] transition-all transform group-hover:scale-110 group-hover:rotate-3 relative">
                    <Image src={cat.img} alt={cat.name} fill className="object-cover" />
                 </div>
                 <span className="text-xs md:text-sm font-black text-center text-gray-800 leading-tight uppercase tracking-tight group-hover:text-[var(--color-green-vibe-primary)] transition">{cat.name}</span>
               </Link>
            ))}
          </div>
        </section>

        {/* QUICK PICKS SECTION */}
        <section className="mb-24 px-4 md:px-10">
          <div className="flex justify-between items-end mb-10">
            <div className="flex items-center gap-4 flex-1">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tighter uppercase italic">Quick Picks</h2>
              <div className="h-1 flex-1 bg-gray-100 rounded-full"></div>
            </div>
            <div className="flex gap-3 ml-6">
              <button 
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full border-2 border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 hover:text-gray-900 transition-all active:scale-90 cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full border-2 border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 hover:text-gray-900 transition-all active:scale-90 cursor-pointer shadow-sm"
              >
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto pb-6 hide-scrollbar gap-6 md:gap-8 snap-x snap-mandatory"
          >
            {mockProducts.slice(0, 6).map((product) => (
              <div key={product.id} className="min-w-[280px] md:min-w-[320px] snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* HEALTHY LIVING BANNER */}
        <section className="mb-20 px-4 md:px-10">
          <div className="bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 rounded-[3rem] p-10 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                  <Heart className="w-6 h-6 text-green-300" />
                  <span className="text-green-300 font-black uppercase tracking-widest text-sm">Healthy Living</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-white italic tracking-tighter mb-4">
                  Nourish Your Body
                </h2>
                <p className="text-green-100 text-lg mb-8 max-w-xl">
                  Every salad is crafted with love using fresh, organic ingredients. Experience the difference of eating truly healthy food.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <Link href="/menu" className="bg-white text-green-900 px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-green-50 transition-all shadow-lg">
                    Browse Menu
                  </Link>
                  <Link href="/about" className="border-2 border-green-400 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-green-800 transition-all">
                    Our Story
                  </Link>
                </div>
              </div>
              <div className="w-full md:w-1/3 grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center">
                  <Leaf className="w-8 h-8 text-green-300 mx-auto mb-2" />
                  <p className="text-white font-black text-2xl">100%</p>
                  <p className="text-green-200 text-xs uppercase">Organic</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center">
                  <Sun className="w-8 h-8 text-yellow-300 mx-auto mb-2" />
                  <p className="text-white font-black text-2xl">30min</p>
                  <p className="text-green-200 text-xs uppercase">Delivery</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center">
                  <Heart className="w-8 h-8 text-red-300 mx-auto mb-2" />
                  <p className="text-white font-black text-2xl">50K+</p>
                  <p className="text-green-200 text-xs uppercase">Happy Users</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center">
                  <Wind className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                  <p className="text-white font-black text-2xl">0g</p>
                  <p className="text-green-200 text-xs uppercase">Preservatives</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="mb-20 px-4 md:px-10">
          <div className="bg-emerald-50 rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase italic mb-4">Ready to Go Green?</h2>
              <p className="text-gray-600 text-lg mb-8">Join thousands of health-conscious food lovers. Order now and experience the freshest salads in town.</p>
              <Link href="/menu" className="inline-flex items-center gap-3 bg-[var(--color-green-vibe-dark)] text-white px-10 py-5 rounded-full font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl">
                Start Ordering <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="w-full md:w-1/3">
              <div className="relative h-48 md:h-64">
                <Image 
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80" 
                  alt="Healthy bowl" 
                  fill 
                  className="object-cover rounded-3xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}