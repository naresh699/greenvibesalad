"use client";
import { mockProducts } from "@/lib/data/mockProducts";
import ProductCard from "@/components/storefront/ProductCard";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function MenuPage() {
  const categories = [
    { 
      name: "Salads", 
      desc: "Farm-fresh greens & house-made dressings.", 
      img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80",
      color: "bg-green-500"
    },
    { 
      name: "Bowls", 
      desc: "Warm grains & high-protein nourish bowls.", 
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80",
      color: "bg-amber-500"
    },
    { 
      name: "Drinks", 
      desc: "Cold-pressed juices & glowing smoothies.", 
      img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80",
      color: "bg-blue-500"
    }
  ];

  const scrollToCategory = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen pb-24 bg-white font-sans">
      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-[var(--color-green-vibe-dark)] mb-6 tracking-tighter italic uppercase leading-none"
          >
            THE <span className="text-[var(--color-green-vibe-primary)]">VIBE</span> MENU
          </motion.h1>
          <p className="text-gray-500 text-lg md:text-xl font-medium leading-relaxed">
            Chef-crafted, sustainably sourced, and incredibly delicious. <br className="hidden md:block" /> Pick your vibe below and start your health revolution.
          </p>
        </div>

        {/* THREE TILES SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => scrollToCategory(cat.name.toLowerCase())}
              className="group relative h-[450px] rounded-[3rem] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <Image 
                src={cat.img} 
                alt={cat.name} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-10">
                <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter mb-2">{cat.name}</h2>
                <p className="text-gray-200 font-medium mb-6 line-clamp-2">{cat.desc}</p>
                <div className="flex items-center gap-2 text-white font-black uppercase text-xs tracking-widest group-hover:gap-4 transition-all">
                  Browse Section <ArrowRight className="w-4 h-4 text-[var(--color-green-vibe-primary)]" />
                </div>
              </div>
              <div className={`absolute top-6 right-6 w-12 h-12 ${cat.color} rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg transform -rotate-12 group-hover:rotate-0 transition-transform`}>
                {cat.name[0]}
              </div>
            </motion.div>
          ))}
        </div>

        {/* FULL MENU GRID */}
        {categories.map((cat) => {
          const categoryProducts = mockProducts.filter((p) => p.category === cat.name);
          return (
            <section key={cat.name} id={cat.name.toLowerCase()} className="mb-24 scroll-mt-32">
              <div className="flex items-center gap-6 mb-12">
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase italic">{cat.name}</h2>
                <div className="h-1 flex-1 bg-gray-100 rounded-full">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100px" }}
                    className="h-full bg-[var(--color-green-vibe-primary)] rounded-full"
                  ></motion.div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {categoryProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
