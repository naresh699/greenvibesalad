"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Heart, ShieldCheck, Sparkles } from "lucide-react";

export default function AboutPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans overflow-hidden">
      <main className="max-w-7xl mx-auto px-6 py-20">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-[var(--color-green-vibe-primary)] rounded-full mb-6">
              <Leaf className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">Our Story</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-[var(--color-green-vibe-dark)] mb-8 tracking-tighter italic uppercase leading-[0.9]">
              The <span className="text-[var(--color-green-vibe-primary)]">Green</span> <br />Revolution
            </h1>
            <p className="text-gray-500 text-lg md:text-xl font-medium leading-relaxed mb-8">
              It started in a small home kitchen in New Delhi with a simple, frustrating observation: Why is &quot;fast food&quot; always synonymous with &quot;unhealthy food&quot;?
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              In 2024, our founder set out to change the narrative. We didn&apos;t just want to sell salads; we wanted to create a <span className="font-black italic text-gray-900 uppercase">Green Vibe</span>—a lifestyle where eating clean is as exciting as it is nourishing.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[var(--color-green-vibe-dark)] text-white px-10 py-5 rounded-full font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl"
            >
              Join the Vibe
            </motion.button>
          </motion.div>

          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="relative h-[500px] md:h-[700px] w-full rounded-[4rem] overflow-hidden shadow-2xl z-10 border-8 border-white">
              <Image 
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Fresh Salad" 
                fill 
                className="object-cover"
              />
            </div>
            {/* Animated leafy backgrounds */}
            <motion.div 
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-green-100 rounded-full blur-3xl -z-10"
            />
            <motion.div 
              animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 w-60 h-60 bg-yellow-100 rounded-full blur-3xl -z-10"
            />
          </motion.div>
        </div>

        {/* Pillars Section */}
        <motion.div 
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          <motion.div variants={fadeIn} className="bg-gray-50 p-12 rounded-[3rem] border border-gray-100 group hover:bg-[var(--color-green-vibe-primary)] transition-all duration-500">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:rotate-12 transition-transform">
              <Heart className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4 uppercase italic group-hover:text-white transition-colors">Crafted with Love</h3>
            <p className="text-gray-500 font-medium group-hover:text-green-50 transition-colors">Every dressing is whisked by hand, and every leaf is inspected for perfection. We treat our food like art.</p>
          </motion.div>

          <motion.div variants={fadeIn} className="bg-gray-50 p-12 rounded-[3rem] border border-gray-100 group hover:bg-[var(--color-green-vibe-dark)] transition-all duration-500">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:rotate-12 transition-transform">
              <ShieldCheck className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4 uppercase italic group-hover:text-white transition-colors">Zero Compromise</h3>
            <p className="text-gray-500 font-medium group-hover:text-green-50 transition-colors">No preservatives. No hidden sugars. Just farm-to-fork honesty that you can taste in every single bite.</p>
          </motion.div>

          <motion.div variants={fadeIn} className="bg-gray-50 p-12 rounded-[3rem] border border-gray-100 group hover:bg-yellow-400 transition-all duration-500">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:rotate-12 transition-transform">
              <Sparkles className="w-8 h-8 text-yellow-500" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4 uppercase italic group-hover:text-black transition-colors">Pure Vibrance</h3>
            <p className="text-gray-500 font-medium group-hover:text-yellow-900 transition-colors">We believe that color is a nutrient. Our bowls are a rainbow of energy designed to keep you glowing all day.</p>
          </motion.div>
        </motion.div>

        {/* Mission Statement */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-32 text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-10 tracking-tighter uppercase italic">
            Our mission is to make New Delhi <span className="underline decoration-[var(--color-green-vibe-primary)] decoration-8">vibrant</span>, one bowl at a time.
          </h2>
          <div className="h-2 w-40 bg-[var(--color-green-vibe-primary)] mx-auto rounded-full"></div>
        </motion.div>

      </main>
    </div>
  );
}
