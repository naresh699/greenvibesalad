"use client";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import { useEffect, useState } from "react";

interface LeafData {
  id: number;
  x: number;
  size: number;
  rotate: number;
  duration: number;
  drift: number;
  delay: number;
}

export default function LeafAnimation() {
  const [leaves, setLeaves] = useState<LeafData[]>([]);

  useEffect(() => {
    const newLeaves = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 40 + 20,
      rotate: Math.random() * 360,
      duration: Math.random() * 10 + 10,
      drift: Math.random() * 10 - 5,
      delay: Math.random() * 10
    }));
    setLeaves(newLeaves);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute text-green-500/10"
          initial={{ 
            x: `${leaf.x}vw`, 
            y: "-10vh", 
            rotate: leaf.rotate,
            opacity: 0 
          }}
          animate={{ 
            y: "110vh",
            x: [`${leaf.x}vw`, `${leaf.x + leaf.drift}vw`, `${leaf.x}vw`],
            rotate: leaf.rotate + 360,
            opacity: [0, 1, 1, 0]
          }}
          transition={{ 
            duration: leaf.duration, 
            repeat: Infinity, 
            ease: "linear",
            delay: leaf.delay
          }}
        >
          <Leaf size={leaf.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}
