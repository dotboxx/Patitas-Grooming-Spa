"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const images = [
  "/images/hero_clinic_interior_1781200942499.png",
  "/images/dog_grooming_1781200953687.png",
  "/images/team_member_1781200973872.png"
];

export default function GalleryModal({ onClose }: { onClose: () => void }) {
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
        onClick={expandedImage ? () => setExpandedImage(null) : onClose}
      />
      
      {!expandedImage ? (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl h-[80vh] flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-white">Galería de Instalaciones</h2>
            <button onClick={onClose} className="bg-white/20 text-white p-3 rounded-full hover:bg-white/40 transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto hide-scrollbar pb-10">
            {images.map((src, idx) => (
              <motion.div 
                key={idx}
                layoutId={`gallery-img-${idx}`}
                onClick={() => setExpandedImage(src)}
                className="relative h-64 w-full rounded-3xl overflow-hidden cursor-pointer group"
              >
                <Image src={src} alt="Galería" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div
          layoutId={`gallery-img-${images.indexOf(expandedImage)}`}
          className="relative w-full max-w-6xl h-[85vh] rounded-3xl overflow-hidden z-10"
          onClick={() => setExpandedImage(null)}
        >
          <Image src={expandedImage} alt="Expanded" fill className="object-contain" />
          <button className="absolute top-6 right-6 bg-black/50 text-white p-3 rounded-full hover:bg-black/80 transition-colors">
            <X size={24} />
          </button>
        </motion.div>
      )}
    </div>
  );
}
