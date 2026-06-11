"use client";

import { motion } from "framer-motion";
import { X, Star } from "lucide-react";
import { useState } from "react";

export default function ReviewModal({ onClose }: { onClose: () => void }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-black/40 backdrop-blur-md"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center"
      >
        <button onClick={onClose} className="absolute top-4 right-4 bg-gray-100 text-gray-500 p-2 rounded-full hover:bg-gray-200 transition-colors">
          <X size={20} />
        </button>
        
        <h2 className="text-3xl font-extrabold text-foreground mb-2">Cuéntanos tu Experiencia</h2>
        <p className="text-gray-500 mb-8">¿Qué tal le fue a tu peludo en su día de spa?</p>

        <form onSubmit={(e) => { e.preventDefault(); alert("Reseña enviada para moderación."); onClose(); }}>
          <div className="flex justify-center gap-2 mb-8">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="transition-transform hover:scale-110 focus:outline-none"
              >
                <Star 
                  size={48} 
                  fill={(hoverRating || rating) >= star ? "#2563EB" : "transparent"}
                  className={`${(hoverRating || rating) >= star ? "text-primary drop-shadow-[0_0_10px_rgba(37,99,235,0.8)]" : "text-gray-300"} transition-colors`}
                />
              </button>
            ))}
          </div>

          <div className="space-y-4 mb-8 text-left">
             <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Nombre de la Mascota</label>
              <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Ej. Toby" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Tu Opinión</label>
              <textarea required rows={3} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none" placeholder="¡Quedó hermoso!"></textarea>
            </div>
          </div>

          <button 
            type="submit"
            disabled={rating === 0}
            className="w-full bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Enviar Reseña
          </button>
        </form>
      </motion.div>
    </div>
  );
}
